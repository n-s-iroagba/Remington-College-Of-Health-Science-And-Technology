describe('Authentication Flows', () => {
  beforeEach(() => {
    // Intercept API calls to prevent backend requirements for this test
    cy.intercept('POST', '**/auth/register', { statusCode: 201, body: { message: 'Success' } }).as('register');
    cy.intercept('POST', '**/auth/login', { statusCode: 200, body: { token: 'fake-jwt-token', user: { role: 'applicant' } } }).as('login');
  });

  it('allows an applicant to register an account', () => {
    cy.visit('/register');
    
    // Assert page renders properly
    cy.contains('Applicant Registration').should('be.visible');
    
    // Fill out the registration form using data-testids
    cy.get('[data-testid="input-firstName"]').type('John');
    cy.get('[data-testid="input-lastName"]').type('Doe');
    cy.get('[data-testid="input-email"]').type('john.doe@example.com');
    cy.get('[data-testid="input-password"]').type('StrongPass123!');
    
    cy.get('[data-testid="button-submit"]').click();
    
    // Verify API call and navigation
    cy.wait('@register');
    cy.url().should('include', '/login');
  });

  it('allows an applicant to login', () => {
    cy.visit('/login');
    
    cy.contains('Remington College').should('be.visible');
    
    cy.get('[data-testid="input-email"]').type('john.doe@example.com');
    cy.get('[data-testid="input-password"]').type('StrongPass123!');
    
    cy.get('[data-testid="button-submit"]').click();
    
    cy.wait('@login');
    cy.url().should('include', '/dashboard/applicant');
  });

  it('allows staff to login via the dedicated secure staff portal', () => {
    cy.intercept('POST', '**/auth/login', { statusCode: 200, body: { token: 'fake-admin-token', user: { role: 'administrator' } } }).as('adminLogin');
    
    cy.visit('/staff/login');
    
    cy.contains('Secure Staff & Administrative Portal').should('be.visible');
    
    // Select role
    cy.get('[data-testid="select-role"]').select('administrator');
    
    cy.get('[data-testid="input-email"]').type('admin@remington.edu');
    cy.get('[data-testid="input-password"]').type('SecureAdmin123!');
    
    cy.get('[data-testid="button-submit"]').click();
    
    cy.wait('@adminLogin');
    cy.url().should('include', '/admin/system'); // Administrators route to system panel
  });
});
