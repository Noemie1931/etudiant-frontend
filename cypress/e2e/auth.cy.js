describe('Authentication', () => {

  it('should display register page', () => {
    cy.visit('http://localhost:4200/register')
    cy.contains('Registration Form')
  })

  it('should register a new user', () => {
    cy.visit('http://localhost:4200/register')
    cy.get('input').first().type('Test')
    cy.get('input').eq(1).type('Cypress')
    cy.get('input').eq(2).type('test.cypress')
    cy.get('input').eq(3).type('Test1234!')
    cy.contains('Register').click()
  })

  it('should display login page', () => {
    cy.visit('http://localhost:4200/login')
    cy.contains('Login')
  })

  it('should login successfully', () => {
    cy.visit('http://localhost:4200/login')
    cy.get('input').first().type('test.cypress')
    cy.get('input').eq(1).type('Test1234!')
    cy.contains('Se connecter').click()
  })

  it('should redirect to login when accessing students without auth', () => {
    cy.clearLocalStorage()
    cy.visit('http://localhost:4200/students')
    cy.url().should('include', '/login')
  })
})
