const { REST, Routes } = require('discord.js');

const token = "token";
const clientId = "1477175682261057729";
const guildId = "1476407837986128026";

const commands = [
  {
    name: 'ping',
    description: 'Отвечает pong',
  },

  {
    name: 'yourid',
    description: 'Ваш id discord',
  },

  {
    name: 'gif',
    description: 'Отправить gif',
  },
  
  {
    name: 'randompassword',
    description: 'Генерация пароля',
  },

    {
    name: 'getrole',
    description: 'Получить роль',
  },

];

const rest = new REST({ version: '10' }).setToken(token);

(async () => {
  try {
    console.log('Регистрируем slash-команды...');

    await rest.put(
      Routes.applicationGuildCommands(clientId, guildId),
      { body: commands }
    );

    console.log('Slash-команды зарегистрированы!');
  } catch (error) {
    console.error(error);
  }
})();