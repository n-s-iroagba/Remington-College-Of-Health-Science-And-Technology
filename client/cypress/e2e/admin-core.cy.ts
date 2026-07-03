describe('Core Admin Flows', () => {
  beforeEach(() => {
    localStorage.setItem('token', 'fake-admin-token');
  });

  it('renders the System Admin workspace', () => {
    cy.intercept('GET', '**/admin/users', {
      statusCode: 200,
      body: [
        { id: 1, email: 'admin@remington.edu', role: 'administrator', status: 'active' }
      ]
    }).as('getUsers');

    cy.visit('/admin/system');
    
    cy.wait('@getUsers');
    
    cy.contains('System Administration').should('be.visible');
    cy.contains('admin@remington.edu').should('be.visible');
  });

  it('renders the Academic Structure workspace', () => {
    cy.intercept('GET', '**/academic/faculties', {
      statusCode: 200,
      body: [
        { id: 1, name: 'Faculty of Clinical Sciences', code: 'FCS' }
      ]
    }).as('getFaculties');

    cy.visit('/admin/academic-structure');
    
    cy.wait('@getFaculties');
    
    cy.contains('Academic Structure').should('be.visible');
    cy.contains('Faculty of Clinical Sciences').should('be.visible');
  });

  it('renders the Cohorts workspace', () => {
    cy.intercept('GET', '**/academic/windows', {
      statusCode: 200,
      body: [
        { id: 1, name: 'Fall 2024 Intake', status: 'ACTIVE' }
      ]
    }).as('getWindows');

    cy.visit('/admin/cohorts');
    
    cy.wait('@getWindows');
    
    cy.contains('Cohorts Management').should('be.visible');
    cy.contains('Fall 2024 Intake').should('be.visible');
  });

  it('renders the Review Panel workspace', () => {
    cy.intercept('GET', '**/applications?status=SUBMITTED', {
      statusCode: 200,
      body: [
        { id: 'APP-200', applicant: { firstName: 'Test', lastName: 'User' }, status: 'SUBMITTED' }
      ]
    }).as('getSubmittedApps');

    cy.visit('/admin/review');
    
    cy.wait('@getSubmittedApps');
    
    cy.contains('Document Review').should('be.visible');
    cy.contains('Test User').should('be.visible');
  });
});
