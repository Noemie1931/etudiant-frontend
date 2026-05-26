describe('Students', () => {

  beforeEach(() => {
    cy.visit('http://localhost:4200/login')
    cy.window().then((win) => {
      cy.stub(win, 'alert').as('alert')
    })
    cy.get('input[formControlName="login"]').type('test.cypress')
    cy.get('input[formControlName="password"]').type('Test1234!')
    cy.contains('Se connecter').click()
    cy.get('@alert').should('have.been.called')
    cy.visit('http://localhost:4200/students')
  })

  it('should display students list', () => {
    cy.contains('Liste des étudiants')
  })

  it('should display add student form', () => {
    cy.contains('Ajouter un étudiant').click()
    cy.url().should('include', '/students/create')
  })

  it('should create a new student', () => {
    cy.visit('http://localhost:4200/students/create')
    cy.get('input[formControlName="firstName"]').type('Jean')
    cy.get('input[formControlName="lastName"]').type('Dupont')
    cy.get('input[formControlName="email"]').type('jean.cypress3@email.com')
    cy.contains('Ajouter').click()
    cy.url().should('include', '/students')
  })
})