/* Configuração da DEMONSTRAÇÃO: sem Firebase, com nomes inventados. */
window.CONFIG = {
  // Nome mostrado na entrada, no menu e na aba do navegador
  nome: "Gestão de Emendas Parlamentares",
  // Nome e sigla do órgão gestor. A sigla aparece onde o sistema aponta quem está com a etapa.
  orgao: "Órgão gestor",
  sigla: "Órgão gestor",
  // true mostra a faixa "ambiente de teste"
  teste: true,

  // Quem responde pelos dados pessoais (nome ou setor e contato). Aparece no aviso de privacidade. Pode ficar vazio.
  encarregado: "",
  // Código da conta (UID) de quem faz o primeiro acesso e cadastra as outras pessoas: console do Firebase > Authentication > Users.
  // As regras do Firestore precisam ter o mesmo código: gere com "npm run regras -- caminho/do/config.js"
  contaAdministrador: "",
  // Bloco firebaseConfig do console do Firebase (Configurações do projeto > Seus apps)
  firebase: null,

  // Usados só na instalação; depois, mude pela tela de cadastros.
  regionais: ["Aurora", "Bela Vista", "Campo Alto", "Lagoa", "Mirante", "Nascente", "Primavera", "Ribeira", "Serra Azul"],
  // [identificação, sigla, nome]. Troque a sigla e o nome; a identificação liga a unidade às etapas do fluxo inicial.
  unidades: [
    ["GAB", "GAB", "Gabinete e relações institucionais"],
    ["PLAN", "PLAN", "Planejamento e captação de recursos"],
    ["TEC", "TEC", "Área técnica assistencial"],
    ["ORC", "ORC", "Orçamento e finanças"],
    ["CONV", "CONV", "Convênios e parcerias"],
    ["COMP", "COMP", "Compras e contratações"],
    ["PREST", "PREST", "Prestação de contas"],
    ["TI", "TI", "Tecnologia"],
  ],
};
