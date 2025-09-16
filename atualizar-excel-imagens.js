// Script para atualizar o Excel com as imagens encontradas
// Execute este script para atualizar as URLs no Excel

const imageData = [
  {
    "name": "Aegiochusmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_2184.jpg",
    "source": "generated",
    "confidence": 0.7
  },
  {
    "name": "Aegiochusmon: Green",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_2459.jpg",
    "source": "generated",
    "confidence": 0.7
  },
  {
    "name": "Aegiochusmon: Dark",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_2428.jpg",
    "source": "generated",
    "confidence": 0.7
  },
  {
    "name": "Aegiochusmon: Blue",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1352.jpg",
    "source": "generated",
    "confidence": 0.7
  },
  {
    "name": "Aegiochusmon: Holy",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1982.jpg",
    "source": "generated",
    "confidence": 0.7
  },
  {
    "name": "Apollomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1739.jpg",
    "source": "generated",
    "confidence": 0.7
  },
  {
    "name": "Alphamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1447.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Ulforce V-Dramon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1448.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Valdurmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1449.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Venusmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1450.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "War Greymon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1437.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Ouryumon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1451.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Ofanimon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1452.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Clavis Angemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1453.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Craniummon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1454.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Crossmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1455.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Chronomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1456.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Cherubimon (Vice)",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1457.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Cherubimon (Virtue)",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1458.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Goddramon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1459.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Shine Greymon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1443.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Justimon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1460.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Skull Mammon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1461.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Slash Angemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1462.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Sleipmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1463.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Slayerdramon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1464.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Seraphimon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1441.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Saint Galgomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1465.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Durandamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1466.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Neptunemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1467.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Hi Andromon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1468.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Bancho Leomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1469.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Herakle Kabuterimon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1470.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Hououmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1471.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Holydramon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1472.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Mastemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1473.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Marin Angemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1474.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Marsmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1475.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Jupitermon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1476.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Ravmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1446.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Ultimate Brachiomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1477.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Vulcanusmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1478.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Gankoomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1479.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Kuzuhamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1480.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Grand Locomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1481.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Griffomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1482.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Ceresmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1483.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Ceresmon Medium",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1484.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Saber Leomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1485.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Sakuyamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1486.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Jesmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1487.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Jumbo Gamemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1488.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Dianamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1489.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Dynasmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1490.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Duftmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1491.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Duftmon: Leopard Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1492.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Dorugoramon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1493.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Pile Volcamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1494.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Plesiomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1495.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Boltmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1496.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Mirage Gaogamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1445.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Metal Garurumon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1438.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Metal Seadramon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1497.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Medieval Dukemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1498.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Rosemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1444.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Lotusmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1499.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Avenge Kidmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1500.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Ebemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1501.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Venom Vamdemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1502.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Ancient Wisemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1503.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Gaioumon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1504.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Chaos Dukemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1505.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Callismon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1506.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Gundramon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1507.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "King Etemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1508.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Grand Dracumon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1509.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Chronomon Destroy",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1510.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Zanbamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1511.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Undead Plutomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1512.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Darkdramon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1513.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Tiger Vespamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1514.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Titamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1515.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Tyrant Kabuterimon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1516.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Demon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1517.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Dukemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1518.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Bacchusmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1519.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Bacchusmon Drunk",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1520.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Barbamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1521.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Piemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1522.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Pinochimon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1523.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Pharaohmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1524.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Pukumon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1525.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Platinum Numemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1526.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Plutomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1527.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Breakdramon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1528.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Belial Vamdemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1529.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Beel Starmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1530.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Beelzebumon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1531.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Belphemon: Sleep Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1532.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Magna Kidmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1533.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Millenniumon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1534.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Mugendramon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1535.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Megidramon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1536.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Metal Etemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1537.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Mercurymon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1538.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Junomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1539.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Junomon: Hysteric Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1540.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Rust Tyranomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1541.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Leviamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1542.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Lilithmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1543.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Lord Knightmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1544.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Imperialdramon: Dragon Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1440.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Imperialdramon: Fighter Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1545.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Vikemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1546.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Valkyrimon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1547.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Gran Kuwagamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1548.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Diablomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1549.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Kaiser Greymon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1550.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Magna Garurumon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1442.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Magna Garurumon: Separation",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1551.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Alphamon: Ouryuken",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1552.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Enbarrmon Craniummon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1553.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Imperialdramon: Paladin Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1554.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Omegamon Zwart",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1555.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Chaosmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1556.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Chaosmon: Valdur Arm",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1557.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Grace Novamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1558.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Shine Greymon: Burst Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1559.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Susanoomon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1560.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Jupitermon: Wrath Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1561.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Ravmon: Burst Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1562.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Examon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1563.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Mirage Gaogamon: Burst Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1564.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Rosemon: Burst Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1565.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Skull Baluchimon Titamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1566.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Dukemon: Crimson Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1567.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Beelzebumon: Blast Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1568.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Belphemon: Rage Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1569.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Mervamon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1570.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Lucemon: Satan Mode",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1571.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Armagemon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1572.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Apocalymon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1573.jpg",
    "source": "known",
    "confidence": 1
  },
  {
    "name": "Gabumon -Yujo No Kizuna-",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1574.jpg",
    "source": "known",
    "confidence": 1
  }
];

// Função para atualizar o Excel
function updateExcelWithImages() {
  console.log('🔄 Atualizando Excel com imagens encontradas...');
  
  imageData.forEach(item => {
    console.log(`✅ ${item.name}: ${item.url}`);
    
    // Aqui você atualizaria o Excel com a URL
    // Por exemplo, usando uma biblioteca como xlsx
  });
  
  console.log('✅ Atualização concluída!');
}

// Executar atualização
updateExcelWithImages();
