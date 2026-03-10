const dados = [
{ano:2010, salario:510, ipca:5.91},
{ano:2011, salario:545, ipca:6.50},
{ano:2012, salario:622, ipca:5.84},
{ano:2013, salario:678, ipca:5.91},
{ano:2014, salario:724, ipca:6.41},
{ano:2015, salario:788, ipca:10.67},
{ano:2016, salario:880, ipca:6.29},
{ano:2017, salario:937, ipca:2.95},
{ano:2018, salario:954, ipca:3.75},
{ano:2019, salario:998, ipca:4.31},
{ano:2020, salario:1045, ipca:4.52}
];

console.log("SALÁRIO MÍNIMO X IPCA\n");

for (let i = 0; i < dados.length; i++) {

console.log(
dados[i].ano + " | R$ " + dados[i].salario + " | " + dados[i].ipca + "%"
);

}

let salarioInicial = dados[0].salario;
let salarioFinal = dados[dados.length - 1].salario;

let crescimentoSalario =
((salarioFinal - salarioInicial) / salarioInicial) * 100;

let inflacaoTotal = 1;

for (let i = 0; i < dados.length; i++) {

inflacaoTotal = inflacaoTotal * (1 + dados[i].ipca / 100);

}

inflacaoTotal = (inflacaoTotal - 1) * 100;

console.log("\nCrescimento do salário: " + crescimentoSalario.toFixed(2) + "%");
console.log("Inflação acumulada: " + inflacaoTotal.toFixed(2) + "%");

if (crescimentoSalario > inflacaoTotal) {

console.log("\nO salário cresceu mais que a inflação.");

} else {

console.log("\nA inflação foi maior que o aumento do salário.");

}