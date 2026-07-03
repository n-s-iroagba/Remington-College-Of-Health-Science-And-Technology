describe('ICT Dashboards Flows', () => {
  beforeEach(() => {
    localStorage.setItem('token', 'fake-admin-token');
  });

  it('renders the Head of ICT Workspace', () => {
    cy.intercept('GET', '**/ict/webhooks', {
      statusCode: 200,
      body: [
        { id: 'wh_123', event: 'payment.success', url: 'https://api.remington.edu/webhooks/paystack', status: 'active', createdAt: '2024-01-01T12:00:00Z' }
      ]
    }).as('getWebhooks');

    cy.visit('/dashboard/head-ict');
    
    cy.wait('@getWebhooks');
    
    cy.contains('Head of ICT Workspace').should('be.visible');
    cy.contains('payment.success').should('be.visible');
    cy.contains('wh_123').should('be.visible');
  });

  it('renders the ICT Officer Diagnostics Dashboard', () => {
    cy.intercept('GET', '**/ict/tickets', {
      statusCode: 200,
      body: [
        { id: 'TKT-1001', title: 'Login Issue', description: 'User cannot login', status: 'OPEN', priority: 'HIGH', createdAt: '2024-01-01T10:00:00Z' }
      ]
    }).as('getTickets');

    cy.visit('/dashboard/ict-officer');
    
    cy.wait('@getTickets');
    
    cy.contains('ICT Officer Diagnostics').should('be.visible');
    cy.contains('Login Issue').should('be.visible');
    cy.contains('TKT-1001').should('be.visible');
  });
});
