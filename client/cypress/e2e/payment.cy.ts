describe('Payment Flows', () => {
  beforeEach(() => {
    localStorage.setItem('token', 'fake-applicant-token');
    
    // Mock the pending applications payment status
    cy.intercept('GET', '**/applications/me', { 
      statusCode: 200, 
      body: { 
        status: 'PENDING',
        program: { fee: 50000, name: 'Medicine' }
      } 
    }).as('getAppStatus');
  });

  it('renders checkout page and submits payment successfully', () => {
    cy.intercept('POST', '**/payments/initialize', { 
      statusCode: 200, 
      body: { 
        authorization_url: 'https://checkout.paystack.com/fake-url',
        reference: 'REF-123456'
      } 
    }).as('initPayment');

    cy.visit('/payment/checkout');
    
    cy.contains('Secure Payment Checkout').should('be.visible');
    
    // Simulate form submission
    cy.get('[data-testid="form-main"]').submit();
    
    cy.wait('@initPayment');
  });

  it('renders payment receipt for an existing transaction', () => {
    cy.intercept('GET', '**/payments/receipt/REF-123456', {
      statusCode: 200,
      body: {
        reference: 'REF-123456',
        amount: 50000,
        status: 'success',
        createdAt: '2024-01-01T12:00:00Z',
        applicationId: 'APP-101'
      }
    }).as('getReceipt');

    cy.visit('/payment/REF-123456/receipt');
    
    cy.wait('@getReceipt');
    
    cy.contains('Payment Receipt').should('be.visible');
    cy.contains('REF-123456').should('be.visible');
    cy.contains('50000').should('be.visible');
    cy.contains('Transaction Successful').should('be.visible');
  });
});
