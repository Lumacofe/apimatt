const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");

Given("que eu acesso a página inicial do ServeRest", () => {
    cy.visit("/");
});

When(
    "eu tento fazer login com email {string} e senha {string}",
    (email, senha) => {
        cy.contains("Login").click(); // ajuste se o texto for diferente
        cy.get("input[name='email']").type(email);
        cy.get("input[name='password']").type(senha);
        cy.contains("Entrar").click(); // ajuste se necessário
    }
);

Then("devo ver uma mensagem de erro de login", () => {
    cy.contains("email ou senha inválidos", { matchCase: false }).should("exist");
});

When("eu clico no botão de cadastro", () => {
    cy.contains("Cadastrar").click(); // ajuste se o texto for diferente
});

Then("devo ver o formulário de cadastro de usuário", () => {
    cy.get("form").within(() => {
        cy.get("input[name='nome']").should("exist");
        cy.get("input[name='email']").should("exist");
        cy.get("input[name='password']").should("exist");
    });
});

When("eu navego para a página de produtos", () => {
    cy.contains("Produtos").click(); // ajuste se necessário
});

Then("devo ver uma lista de produtos cadastrados", () => {
    cy.get("table").should("exist");
    cy.get("table tbody tr").its("length").should("be.greaterThan", 0);
});

When(
    "eu tento cadastrar um usuário com nome {string} email {string} e senha {string}",
    (nome, email, senha) => {
        cy.contains("Cadastrar").click();
        if (nome) cy.get("input[name='nome']").type(nome);
        cy.get("input[name='email']").type(email);
        cy.get("input[name='password']").type(senha);
        cy.contains("Salvar").click(); // ajuste se necessário
    }
);

Then("devo ver uma mensagem de erro de validação", () => {
    cy.contains("campo obrigatório", { matchCase: false }).should("exist");
});

When("eu clico em um produto da lista", () => {
    cy.contains("Produtos").click();
    cy.get("table tbody tr").first().click();
});

Then("devo ver os detalhes do produto selecionado", () => {
    cy.contains("Detalhes do produto", { matchCase: false }).should("exist");
});