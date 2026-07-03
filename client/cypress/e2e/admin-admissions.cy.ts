describe('Admissions Admin Flows', () => {
  beforeEach(() => {
    localStorage.setItem('token', 'fake-admin-token');
  });

  it('renders the Board Panel', () => {
    cy.intercept('GET', '**/applications', {
      statusCode: 200,
      body: [
        { id: 'APP-300', applicant: { firstName: 'Alice', lastName: 'Williams' }, status: 'RECOMMENDED' }
      ]
    }).as('getApps');

    cy.visit('/admin/board-panel');
    
    cy.wait('@getApps');
    
    cy.contains('Board Verification Panel').should('be.visible');
    cy.contains('Alice Williams').should('be.visible');
  });

  it('renders the Chairman Board panel', () => {
    cy.visit('/dashboard/board');
    
    cy.contains('School Board Executive Panel').should('be.visible');
  });

  it('renders the Head of Admissions Workspace', () => {
    cy.intercept('GET', '**/venues', {
      statusCode: 200,
      body: [
        { id: 1, name: 'Main Exam Hall', capacity: 500, available: true }
      ]
    }).as('getVenues');
    
    cy.intercept('GET', '**/applications?status=RECOMMENDED', {
      statusCode: 200,
      body: [
        { id: 'APP-400', applicant: { firstName: 'Bob', lastName: 'Taylor' }, status: 'RECOMMENDED' }
      ]
    }).as('getRecommendedApps');

    cy.visit('/dashboard/head-admissions');
    
    cy.wait('@getVenues');
    cy.wait('@getRecommendedApps');
    
    cy.contains('Head of Admissions Workspace').should('be.visible');
    cy.contains('Main Exam Hall').should('be.visible');
    cy.contains('Bob Taylor').should('be.visible');
  });

  it('renders the Scores Entry panel', () => {
    cy.intercept('GET', '**/applications?status=APPROVED', {
      statusCode: 200,
      body: [
        { id: 'APP-500', applicant: { firstName: 'Charlie', lastName: 'Brown' }, status: 'APPROVED' }
      ]
    }).as('getApprovedApps');

    cy.visit('/admin/scores');
    
    cy.wait('@getApprovedApps');
    
    cy.contains('Score Entry').should('be.visible');
    cy.contains('Charlie Brown').should('be.visible');
  });
});
