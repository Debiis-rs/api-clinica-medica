'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Paciente extends Model {}

  Paciente.init(
    {
      nome: DataTypes.STRING,
      idade: DataTypes.INTEGER,
      sexo: DataTypes.STRING,
      usuario: DataTypes.STRING,
      senha: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: 'Paciente', // tabela: Pacientes
    }
  );

  return Paciente;
};
