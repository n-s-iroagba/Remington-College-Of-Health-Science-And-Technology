describe('Email Verification Flows', () => {
  beforeEach(() => {
    cy.intercept('POST', '**/auth/verify-email', {
      statusCode: 200,
      body: { message: 'Email verified successfully.' }
    }).as('verifyEmail');

    cy.intercept('POST', '**/auth/resend-verification', {
      statusCode: 200,
      body: { message: 'If that email exists, a verification link has been sent.' }
    }).as('resendEmail');
  });

  it('verifies an email successfully with a valid token', () => {
    cy.visit('/verify-email?token=valid-token');
    
    cy.wait('@verifyEmail');
    
    // Assert success view renders
    cy.contains('Email Verified Successfully').should('be.visible');
    cy.contains('Proceed to Login').should('be.visible');
  });

  it('displays an error if the verification token is invalid', () => {
    cy.intercept('POST', '**/auth/verify-email', {
      statusCode: 400,
      body: { message: 'Invalid token' }
    }).as('verifyEmailError');

    cy.visit('/verify-email?token=invalid-token');
    
    cy.wait('@verifyEmailError');
    
    cy.contains('Verification Failed').should('be.visible');
    cy.contains('request a new link below').should('be.visible');
  });

  it('allows user to request a new verification link on failure', () => {
    cy.intercept('POST', '**/auth/verify-email', {
      statusCode: 400,
      body: { message: 'Invalid token' }
    }).as('verifyEmailError');

    cy.visit('/verify-email?token=expired-token');
    
    cy.wait('@verifyEmailError');

    cy.get('[data-testid="input-resend-email"]').type('test@example.com');
    cy.get('[data-testid="button-resend"]').click();
    
    cy.wait('@resendEmail');
    
    cy.contains('new link has been sent').should('be.visible');
  });
});
