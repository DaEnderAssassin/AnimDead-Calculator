const Settings = document.getElementById("Settings");
Settings.addEventListener("input", (event) => {
  event.preventDefault();
  
//Set variables
  //Clear Console
  console.clear();
var  WizardLevel = document.getElementById("WizardLevelSelect").value;
var  Necromancer = document.getElementById("NecromancerSelect").checked;
var  INTMod = document.getElementById("INTModSelect").value;
var  UndeadType = document.getElementById("UndeadTypeSelect").value;
var  UndeadCount = document.getElementById("UndeadCountSelect").value;
var  FamilarType = document.getElementById("FamilarTypeSelect").value;
var  FamilarFriend = document.getElementById("FamilarFriendSelect").checked;
var  BFLevel = document.getElementById("BFLevelSelect").value;
var  BFTypeBrute = document.getElementById("BruteSelect").checked;
var  HordeDamageTaken = document.getElementById("HordeDamageTaken").value;
var  FamilarDamageTaken = document.getElementById("FamilarDamageTaken").value;

//Damage Math
  //Horde
  var HordeDMGTotal = HordeDamageTaken.trim().split(/\r?\n/).reduce((sum, line) => sum + (Number(line) || 0), 0);
  //Familar
  var FamilarDMGTotal = FamilarDamageTaken.trim().split(/\r?\n/).reduce((sum, line) => sum + (Number(line) || 0), 0);
 

//Stats
  //PCs
  var ProfiencyBonusArray = [2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,6,6,6,6]
  var ProfiencyBonus = ProfiencyBonusArray[WizardLevel - 1]
  //Skeleton
  var Skeleton = { HP: 13, AC: 14, AtkRoll: 5, DDice: "1d6", DMod: 3, DType: "Piercing" };
  //Zombie
  var Zombie = { HP: 15, AC: 8, AtkRoll: 3, DDice: "1d6", DMod: 1, DType: "Bludgeoning" };
  //Battle Familar
  var BattleFamilar = { HP: 10 + (BFLevel * 5), BruteHP: 10, AC: 11 + Number(BFLevel), AtkRoll: INTMod + ProfiencyBonus, DDice: "1d8", DMod: 3 + Number(BFLevel), DType: "Force" };

//print Variables and set Thrall/Bolster/FamilarFriend bonuses
  //Give UndeadCount a value if not set
  if (UndeadCount < 1) {
    var UndeadCount = 0
  }


  console.log("Core Variables" + "\n" + "Wizard Level: "  + WizardLevel + "\n" + "Necromancer? " + Necromancer + "\n" +"INT Modifer: " + INTMod + "\n" + "PB: " + ProfiencyBonus + "\n" + "Horde Type: " + UndeadType + "\n" + "Horde Size: " + UndeadCount + "\n" + "Familar? " + FamilarType + "\n" + "Familar Friend? " + FamilarFriend + "\n" + "BF Level: " + BFLevel);

    //Undead Thralls
  if (WizardLevel >= 6 && Necromancer == true){
    var ThrallHP = Math.floor(parseInt(WizardLevel)/2) + parseInt(INTMod);
    var ThrallDMG = ", " + INTMod.slice(1) + " Necrotic"   
  } else {
    var ThrallHP = 0
    var ThrallDMG = ""
  }
  //Set Horde HP
  if (UndeadType == "Skeleton") {
      var HordeHPSingle = Skeleton.HP + ThrallHP 
      var HordeDDice = Skeleton.DDice
      var HordeAC = Skeleton.AC
      var HordeDMod = Skeleton.DMod + " " + Skeleton.DType + ThrallDMG
    } else if (UndeadType == "Zombie") {
      var HordeHPSingle = Zombie.HP + ThrallHP 
      var HordeDDice = Zombie.DDice
      var HordeAC = Zombie.AC
      var HordeDMod = Zombie.DMod + " " + Skeleton.DType + ThrallDMG
    } else {
      var HordeHPSingle = 0
    }
  //Death's Master (Bolster)
  if (WizardLevel >= 14 && Necromancer == true){
    var Bolster = Math.floor(parseInt(WizardLevel)/2);

  } else {
    var Bolster = 0
  }

  //Familar Friend
  if (FamilarFriend == true){
    var FamilarFriendHP = parseInt(WizardLevel)*2
  } else {
    var FamilarFriendHP = 0
  }


  //Familar
 if (FamilarType == "Skeleton") {
  var FamilarHP = Skeleton.HP + FamilarFriendHP
  var FamilarAC = Skeleton.AC
  var FamilarDDice = Skeleton.DDice
  var FamilarDMod = " + " + Skeleton.DMod + " " + Skeleton.DType + ThrallDMG
} else if (FamilarType == "Zombie") {
  var FamilarHP =  Zombie.HP + FamilarFriendHP
  var FamilarAC = Zombie.AC
  var FamilarDDice = Zombie.DDice
  var FamilarDMod = " + " + Zombie.DMod + " " + Zombie.DType + ThrallDMG
} else {
  var FamilarHP = 0
  var FamilarAC = 0
  var FamilarDDice = "0d0"
}
  //Battle Familar
if (BFLevel > 1) {
  if (BFTypeBrute == true) {
    var FamilarTempHP = BattleFamilar.HP + 10
    var FamilarAC = BattleFamilar.AC + 2
  } else {
    var FamilarTempHP = BattleFamilar.HP
    var FamilarAC = BattleFamilar.AC
  }
  var FamilarDDice = BattleFamilar.DDice
  var FamilarDMod = " + " + BattleFamilar.DMod + " " + BattleFamilar.DType + ThrallDMG
}
console.log("Other Variables" + "\n" + "Thrall HP " + ThrallHP + "\n" + "Thrall DMG " + ThrallDMG + "\n" + "Bolster " + Bolster + "\n" + "Familar Friend HP " + FamilarFriendHP)

//Horde Info
var HordeHPTotal = UndeadCount * HordeHPSingle;
var HordeHPCurrent = HordeHPTotal - HordeDMGTotal;
var HordeCountLiving = Math.ceil(HordeHPCurrent / HordeHPSingle);
var HordeHPRemainder = HordeHPCurrent - ((HordeCountLiving - 1 ) * HordeHPSingle);


document.getElementById("HordeTypeDisplay").textContent = UndeadType;
document.getElementById("UndeadCountDisplay").textContent = HordeCountLiving;
document.getElementById("HordeHPSingleDisplay").textContent = HordeHPRemainder;
document.getElementById("HordeHPTotalDisplay").textContent = HordeHPCurrent;
document.getElementById("HordeACDisplay").textContent = HordeAC;
document.getElementById("HordeDDiceDisplay").textContent = HordeDDice;
document.getElementById("HordeDModDisplay").textContent = HordeDMod;


//Familar Info
var FamilarHPCurrent = FamilarHP - FamilarDMGTotal;

document.getElementById("FamilarTypeDisplay").textContent = FamilarType
document.getElementById("FamilarHPDisplay").textContent = FamilarHPCurrent
document.getElementById("FamilarTempHPDisplay").textContent = FamilarTempHP
document.getElementById("FamilarACDisplay").textContent = FamilarAC
document.getElementById("FamilarDDiceDisplay").textContent = FamilarDDice;
document.getElementById("FamilarDModDisplay").textContent = FamilarDMod;
});
