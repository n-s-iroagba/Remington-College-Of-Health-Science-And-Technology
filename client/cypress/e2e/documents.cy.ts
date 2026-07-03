describe('Document Flows', () => {
  beforeEach(() => {
    localStorage.setItem('token', 'fake-applicant-token');
  });

  it('renders the Admission Letter correctly', () => {
    cy.intercept('GET', '**/applications/me', {
      statusCode: 200,
      body: {
        id: 'APP-101',
        status: 'ADMITTED',
        applicant: { firstName: 'Jane', lastName: 'Smith' },
        program: { name: 'Nursing Science' }
      }
    }).as('getApp');

    cy.visit('/documents/admission-letter/APP-101');
    
    cy.wait('@getApp');
    
    cy.contains('Provisional Offer of Admission').should('be.visible');
    cy.contains('Jane Smith').should('be.visible');
    cy.contains('Nursing Science').should('be.visible');
  });

  it('renders the Exam Slip correctly', () => {
    cy.intercept('GET', '**/applications/me', {
      statusCode: 200,
      body: {
        id: 'APP-102',
        status: 'APPROVED',
        applicant: { firstName: 'Mark', lastName: 'Johnson' },
        program: { name: 'Pharmacy' },
        venue: { name: 'Main Hall', location: 'Block A' },
        examDate: '2024-09-15T09:00:00Z'
      }
    }).as('getAppForExam');

    cy.visit('/documents/exam-slip/APP-102');
    
    cy.wait('@getAppForExam');
    
    cy.contains('Examination Slip').should('be.visible');
    cy.contains('Mark Johnson').should('be.visible');
    cy.contains('Main Hall').should('be.visible');
    cy.contains('Pharmacy').should('be.visible');
  });
});
