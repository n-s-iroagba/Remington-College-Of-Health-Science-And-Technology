describe('Applicant Flows', () => {
  beforeEach(() => {
    // Mock user login and API queries
    localStorage.setItem('token', 'fake-applicant-token');
    
    // Mock the application status check
    cy.intercept('GET', '**/applications/me', { 
      statusCode: 200, 
      body: { 
        status: 'SUBMITTED',
        programId: 1,
        applicant: { firstName: 'John', lastName: 'Doe', _count: { documents: 2 } }
      } 
    }).as('getAppStatus');
  });

  it('renders the applicant dashboard and navigates to biodata form', () => {
    cy.visit('/dashboard/applicant');
    cy.wait('@getAppStatus');
    
    cy.contains('Applicant Portal').should('be.visible');
    cy.contains('SUBMITTED').should('be.visible');
    
    // Attempt navigation to Biodata
    cy.visit('/application/biodata');
    cy.contains('Biodata Collection').should('be.visible');
  });

  it('allows filling out the biodata form', () => {
    cy.intercept('POST', '**/applications/biodata', { statusCode: 200, body: { success: true } }).as('submitBiodata');
    
    cy.visit('/application/biodata');
    
    cy.get('[data-testid="form-main"]').should('be.visible');
    
    // Type in fields that were modified by perl script
    cy.get('input[type="text"]').first().type('123 Main St'); // Example interacting with standard inputs if testids are partial
    
    // Submit form
    cy.get('[data-testid="button-submit"]').click();
    
    cy.wait('@submitBiodata');
  });

  it('renders the application status page correctly', () => {
    cy.visit('/application/status');
    cy.wait('@getAppStatus');
    
    cy.contains('Application Status').should('be.visible');
    cy.contains('Current Phase').should('be.visible');
  });
});
