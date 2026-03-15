
import userData from "../fixtures/userInfo.json"
describe('login', () => {
  beforeEach(() => {
    cy.visit('https://testzootopia.loremipsum.ge/ka')

  })
  it('login with incorrect email format', function () {

    cy.login(userData.invaliduser.email, userData.registereduser.password)


    cy.contains('პაროლის აღდგენა').should('be.visible')
    cy.contains('არასწორი ელ_ფოსტა').should('be.visible')
  })

  it('login with incorrect password', () => {
    cy.visit('https://testzootopia.loremipsum.ge/ka')
    cy.contains('შესვლა').click({ force: true })
    cy.get('input[name="login_email"]').type('Elenemunjishvili17@gmail.com', { force: true })
    cy.get('input[name="login_password"]').type('wrongpassword', { force: true })
    cy.get('button[type="submit"').last().click({ force: true })
    cy.contains('პაროლის აღდგენა').should('be.visible')


  })
})