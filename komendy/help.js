const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message, args) => {
  const prefix = db.fetch(`${message.guild.id}.prefix`);
  if (!args[0]) {
    let helpMain = new Discord.MessageEmbed()
      .setTitle("Pomoc AmpersandBota")
      .setDescription(
        `Wpisz \`${prefix}help categories\` żeby zobaczyć wszystkie dostępne kategorie komend.\n**Strona internetowa AmpersandBota:** https://ampersandbot.xyz`
      )
    .addField("Informacja", "W trakcie tworzenia jest nowa wersja v5. Będzie ona obejmowała wszystkie obecne, jak i nowe funkcje. Jeśli chciał(-a)byś przetestować nową wersję, dołącz na nasz [Serwer deweloperski](https://discord.gg/ggvm5GKbev).")
      .setColor("RANDOM");
    message.channel.send(helpMain);
  }

  if (args[0]?.toLowerCase() == "categories") {
    let helpCategories = new Discord.MessageEmbed()
      .setTitle("Pomoc AmpersandBota")
      .setDescription(
        "Oto lista kategorii dostępnych komend. Wpisz `a?help <kategoria>`, żeby dowiedzieć się, jakie komendy są obsługiwane.\nAmpersandBot obsługuje **57** komend.\n\n- Informacyjne (9)\n- Deweloperskie (3)\n- Moderacja (8)\n- Zdjęcia (7)\n- Rozrywka (11)\n- Narzędzia (7)\n- Konfiguracja (6)\n- Ekonomia (6)"
      )
      .addField("Informacja", "W trakcie tworzenia jest nowa wersja v5. Będzie ona obejmowała wszystkie obecne, jak i nowe funkcje. Jeśli chciał(-a)byś przetestować nową wersję, dołącz na nasz [Serwer deweloperski](https://discord.gg/ggvm5GKbev).")
      .setColor("RANDOM");
    return message.channel.send(helpCategories);
  }
  if (args[0]?.toLowerCase() == "informacyjne") {
    let embed = new Discord.MessageEmbed()
      .setTitle("Pomoc AmpersandBota")
      .setDescription(
        "Komendy z kategorii Informacyjne:\n- `help` - wyświetla pomoc bota \n- `serverinfo` - informacje o serwerze \n- `userinfo [ID osoby / @zaczepka / nazwa użytkownika]` - informacje o Twoim koncie lub innej osoby\n- `invite` - zaproś bota na swój serwer \n- `info` - informacje o bocie \n- `ping` - jak szybko bot reaguje na komendy\n- `botstats` - statystyki bota\n- `donate` - wesprzyj twórców bota\n- `coronavirus [kraj]` - statystyki COVID-19 dla świata bądź podanego kraju"
      )
      .addField("Informacja", "W trakcie tworzenia jest nowa wersja v5. Będzie ona obejmowała wszystkie obecne, jak i nowe funkcje. Jeśli chciał(-a)byś przetestować nową wersję, dołącz na nasz [Serwer deweloperski](https://discord.gg/ggvm5GKbev).")
      .setColor("RANDOM");
    return message.channel.send(embed);
  }
  if (args[0]?.toLowerCase() == "deweloperskie") {
    let embed = new Discord.MessageEmbed()
      .setTitle("Pomoc AmpersandBota")
      .setDescription(
        "Komendy z kategorii Deweloperskie:\n- `eval` - demonstracja kodu w JS na żywo **(tylko dla deweloperów)**\n- `addglobalban` - dodaje globalbana (dla deweloperów)\n- `globalbany` - sprawdź listę globalnych banów"
      )
      .addField("Informacja", "W trakcie tworzenia jest nowa wersja v5. Będzie ona obejmowała wszystkie obecne, jak i nowe funkcje. Jeśli chciał(-a)byś przetestować nową wersję, dołącz na nasz [Serwer deweloperski](https://discord.gg/ggvm5GKbev).")
      .setColor("RANDOM");
    return message.channel.send(embed);
  }
  if (args[0]?.toLowerCase() == "moderacja") {
    let embed = new Discord.MessageEmbed()
      .setTitle("Pomoc AmpersandBota")
      .setDescription(
        "Komendy z kategorii Moderacja:\n- `kick <@zaczepka> [powód]` - wyrzuca oznaczoną osobę, można nadać powód\n- `ban <@zaczepka> [powód]` - to samo co `a?kick`, ale banuje\n - `purge <liczba wiadomości>` - kasuje masowo wiadomości\n - `warn <@zaczepka> [powód]` - ostrzega użytkownika\n- `unwarn <@zaczepka> [powód]` - usuwa ostrzeżenie użytkownikowi\n- `resetwarns <@zaczepka>` - usuwa wszystkie ostrzeżenia oznaczonemu użytkownikowi\n- `mute <@zaczepka> [powód]` - wycisz oznaczonego użytkownika (już wkrótce)\n - `mutedrole <create | set> <@wzmianka roli>` - ustaw rolę dla wyciszonych osób (już wkrótce)"
      )
      .addField("Informacja", "W trakcie tworzenia jest nowa wersja v5. Będzie ona obejmowała wszystkie obecne, jak i nowe funkcje. Jeśli chciał(-a)byś przetestować nową wersję, dołącz na nasz [Serwer deweloperski](https://discord.gg/ggvm5GKbev).")
      .setColor("RANDOM");
    return message.channel.send(embed);
  }
  if (args[0]?.toLowerCase() == "zdjęcia") {
    let embed = new Discord.MessageEmbed()
      .setTitle("Pomoc AmpersandBota")
      .setDescription(
        "Komendy z kategorii Zdjęcia:\n- `blur <URL zdjęcia>` - zamazuje zdjęcie \n- `invert <URL zdjęcia>` - odwraca kolory bota\n- `greyscale <URL zdjęcia>` - zdjęcie we wszystkich odcieniach szarości\n- `sepia <URL zdjęcia>` - nałóż filtr sepii na zdjęcie\n- `amiajoke [URL zdjęcia]` - *czy Ty sobie ze mnie żartujesz?*\n- `emboss [URL obrazka]` - wygeneruj obrazek w wersji kamiennej\n- `deepfry [URL obrazka]` - stwórz obrazek wydrukowany na frytkownicy (zaraz chwila, czy to jest możliwe?)"
      )
      .addField("Informacja", "W trakcie tworzenia jest nowa wersja v5. Będzie ona obejmowała wszystkie obecne, jak i nowe funkcje. Jeśli chciał(-a)byś przetestować nową wersję, dołącz na nasz [Serwer deweloperski](https://discord.gg/ggvm5GKbev).")
      .setColor("RANDOM");
    return message.channel.send(embed);
  }
  if (args[0].toLowerCase() == "rozrywka") {
    let embed = new Discord.MessageEmbed()
      .setTitle("Pomoc AmpersandBota")
      .setDescription(
        "Komendy z kategorii Rozrywka:\n- `gdcomment <tekst>` - generuje komentarz z gry Geometry Dash\n- `gdtextbox <tekst>` - *You have much orbs! Why do not you visit my shop?*\n- `8ball <pytanie>` - zadaj pytanie kuli 8 \n- `howgay <przedmiot>` - test na ~~koronawirusa~~ wiesz co\n- `mediaexpert` - losowy sklep mediaexpertu (dla beki)\n- `cowsay <tekst>` - krowy też mają swój głos\n- `trash <URL zdjęcia>` - wrzuć kogoś do kosza \n- `captcha <tekst>` - **nie jestem robotem** \n- `facts <tekst>` - fakty o wszystkim i niczym \n- `calling <tekst>` - *zadzwoń* do kogoś \n- `achievement <tekst>` - zdobyłeś osiągnięcie"
      )
      .addField("Informacja", "W trakcie tworzenia jest nowa wersja v5. Będzie ona obejmowała wszystkie obecne, jak i nowe funkcje. Jeśli chciał(-a)byś przetestować nową wersję, dołącz na nasz [Serwer deweloperski](https://discord.gg/ggvm5GKbev).")
      .setColor("RANDOM");
    return message.channel.send(embed);
  }
  if (args[0].toLowerCase() == "narzędzia") {
    let embed = new Discord.MessageEmbed()
      .setTitle("Pomoc AmpersandBota")
      .setDescription(
        "Komendy z kategorii Narzędzia:\n- `say <tekst>` - bot powtarza po tobie tekst \n- `poll <treść ankiety>` - ankieta (nazwa komendy mówi sama za siebie)\n- `avatarbase` - masz problem z wybraniem tła do swojego zdjęcia profilowego? Pozwól AmpersandBotowi dokonać wyboru!\n- `gdlevelname` - dobierz losową nazwę poziomu w Geometry Dash\n- `getrolemembers <rola>` - sprawdź, ile osób ma daną rolę \n- `pogoda <miasto>` - sprawdź pogodę dla swojego miasta (obsługuje wpisywane nazwy zarówno z małej, jak i wielkiej litery)\n- `morse <zakoduj/odkoduj> <tekst>` - zakoduj lub odkoduj tekst z użyciem kodu Morse'a"
      )
      .addField("Informacja", "W trakcie tworzenia jest nowa wersja v5. Będzie ona obejmowała wszystkie obecne, jak i nowe funkcje. Jeśli chciał(-a)byś przetestować nową wersję, dołącz na nasz [Serwer deweloperski](https://discord.gg/ggvm5GKbev).")
      .setColor("RANDOM");
    return message.channel.send(embed);
  }
  if (args[0]?.toLowerCase() == "ekonomia") {
    let embed = new Discord.MessageEmbed()
      .setTitle("Pomoc AmpersandBota")
      .setDescription(
        "Komendy z kategorii Ekonomia:\n- `balance [@oznaczenie]` - sprawdź stan konta\n- `work` - podejmij pracę\n- `dorob` - zarób dodatkowe pieniądze\n- `pay <@oznaczenie> <liczba AmpersandCoins>` - przekaż pieniądze innej osobie\n- `deposit <liczba AmpersandCoins>` - wpłać pieniądze do banku\n- `withdraw <liczba AmpersandCoins>` - wypłać pieniądze z banku"
      )
      .addField("Informacja", "W trakcie tworzenia jest nowa wersja v5. Będzie ona obejmowała wszystkie obecne, jak i nowe funkcje. Jeśli chciał(-a)byś przetestować nową wersję, dołącz na nasz [Serwer deweloperski](https://discord.gg/ggvm5GKbev).")
      .setColor("RANDOM");
    return message.channel.send(embed);
  }
  if (args[0]?.toLowerCase() == "konfiguracja") {
    let embed = new Discord.MessageEmbed()
      .setTitle("Pomoc AmpersandBota")
      .setDescription(
        "Komendy z kategorii Konfiguracja\n- `setprefix <prefix>` - ustaw prefix bota \n- `messagelog <ID kanału>` - logi o wiadomościach na wyznaczonym kanale\n- `channellog <ID kanału>` - to samo co `a?messagelog`, ale loguje zmiany w kanałach \n- `setwelcome <enable/disable> <channel ID_kanału> <message wiadomość_powitalna>` - ustawianie powitania \n- `setgoodbye <enable/disable> <channel ID_kanału> <message wiadomość_powitalna>` - ustawianie pożegnań \n- `antyreklama <enable/disable>` - ustaw antyreklamę (wpisz komendę bez argumentów żeby otrzymać pomoc)"
      )
      .addField("Informacja", "W trakcie tworzenia jest nowa wersja v5. Będzie ona obejmowała wszystkie obecne, jak i nowe funkcje. Jeśli chciał(-a)byś przetestować nową wersję, dołącz na nasz [Serwer deweloperski](https://discord.gg/ggvm5GKbev).")
      // .setFooter("Jeżeli są jakieś wyłączone komendy będą one przekreślone.")
      .setColor("RANDOM");
    return message.channel.send(embed);
  }
};
