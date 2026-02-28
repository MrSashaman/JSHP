const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

const gifUrl = 'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHU2aDh0cTE4cm1mdXBnNHBsdzVqZGVvMDlycGx4OHNoY2k4c281MCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3hBTH8bV4n5RKZXQe6/giphy.gif'; 

const crypto = require('crypto');

function generatePassword(length = 12) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
  let rpassword = "";

  const randomBytes = crypto.randomBytes(length);

  for (let i = 0; i < length; i++) {
    rpassword += chars[randomBytes[i] % chars.length];
  }

  return rpassword;
}



client.once('ready', () => {
  console.log(`БОТ ЗАШЁЛ: ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ping') {
    await interaction.reply('pong 🏓');
  }

    if (interaction.commandName === 'gif') {
        await interaction.reply({ content: gifUrl });
    }

    if (interaction.commandName === 'yourid') {
    await interaction.reply(`Ваш ID: ${interaction.user.id}`);
  }

    if (interaction.commandName === 'getrole') {
      const roleId = '1476409107002036337';
      const member = interaction.guild.members.cache.get(interaction.user.id); 

      if (member) {
        member.roles.add(roleId)
          .then(() => {
            console.log('Роль добавлена');
            interaction.reply('Роль успешно добавлена!');
          })
          .catch(console.error);
      } else {
        interaction.reply('Не удалось найти пользователя в сервере!');
      }
    }

if (interaction.commandName === 'randompassword') {
    const password = generatePassword(16); 
    await interaction.reply({
        content: `Ваш пароль: ${password}`,
        ephemeral: true 
    });
}
  

});



const token = "token";

client.login(token);