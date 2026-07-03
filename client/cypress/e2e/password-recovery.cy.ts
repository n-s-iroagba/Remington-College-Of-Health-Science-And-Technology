describe('Password Recovery Flows', () => {
  beforeEach(() => {
    cy.intercept('POST', '**/auth/forgot-password', {
      statusCode: 200,
      body: { message: 'Password reset link sent successfully.' }
    }).as('forgotPassword');

    cy.intercept('POST', '**/auth/reset-password', {
      statusCode: 200,
      body: { message: 'Password has been reset successfully.' }
    }).as('resetPassword');
  });

  it('allows a user to request a password reset link', () => {
    cy.visit('/forgot-password');
    
    cy.contains('Password Recovery').should('be.visible');
    
    cy.get('[data-testid="input-email"]').type('forgot@example.com');
    cy.get('[data-testid="form-forgot-password"]').submit();
    
    cy.wait('@forgotPassword');
    
    // Assert success view renders
    cy.contains('Check your email').should('be.visible');
  });

  it('displays an error if passwords do not match on reset form', () => {
    cy.visit('/reset-password?token=fake-recovery-token');
    
    cy.contains('Set New Password').should('be.visible');
    
    cy.get('[data-testid="input-password"]').type('NewPass123!');
    cy.get('[data-testid="input-confirm-password"]').type('DifferentPass123!');
    
    cy.get('[data-testid="form-reset-password"]').submit();
    
    // Should see client-side validation error
    cy.contains('Passwords do not match').should('be.visible');
  });

  it('allows a user to set a new password with a valid token', () => {
    cy.visit('/reset-password?token=fake-recovery-token');
    
    cy.get('[data-testid="input-password"]').type('NewPass123!');
    cy.get('[data-testid="input-confirm-password"]').type('NewPass123!');
    
    cy.get('[data-testid="form-reset-password"]').submit();
    
    cy.wait('@resetPassword');
    
    // Valid mutation leads to login redirection
    cy.url().should('include', '/login');
  });
});
