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
var  DamageMode = document.getElementById("DamageMode").value;
var  Advantage = document.getElementById("AdvantageType").value;
var  TargetAC = document.getElementById("TargetAC").value;
var  AoEDensity = document.getElementById("AoEDensity").value;
var  AoETypeCheck = document.getElementById("AoEType");
var  AoEType = document.getElementById("AoEType").value;
var  AoESizeByType = document.getElementById("AoESize");
var  AoESize = document.getElementById("AoESize").value;

//Damage Math
  //Horde
  var HordeDMGTotal = HordeDamageTaken.trim().split(/\r?\n/).reduce((sum, line) => sum + (Number(line) || 0), 0);
  //Familar
  var FamilarDMGTotal = FamilarDamageTaken.trim().split(/\r?\n/).reduce((sum, line) => sum + (Number(line) || 0), 0);
 

//Data
  //PCs
  var ProfiencyBonusArray = [2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,6,6,6,6];
  var ProfiencyBonus = ProfiencyBonusArray[WizardLevel - 1];
  //Skeleton
  var Skeleton = { HP: 13, AC: 14, AtkRoll: 5, DDice: "1d6", DMod: 3, DType: "Piercing" };
  //Zombie
  var Zombie = { HP: 15, AC: 8, AtkRoll: 3, DDice: "1d6", DMod: 1, DType: "Bludgeoning" };
  //Battle Familar
  var BattleFamilar = { HP: 10 + (BFLevel * 5), BruteHP: 10, AC: 11 + Number(BFLevel), AtkRoll: INTMod + ProfiencyBonus, DDice: "1d8", DMod: 3 + Number(BFLevel), DType: "Force" };
  //Mob Results
  var MobBase = [1,1,0.9,0.9,0.8,0.8,0.7,0.7,0.6,0.6,0.5,0.5,0.4,0.4,0.3,0.3,0.2,0.2,0.1,0.1,0,0];
  var MobAdv = [1,1,1,1,1,1,0.9,0.9,0.9,0.8,0.8,0.7,0.7,0.6,0.5,0.5,0.4,0.3,0.2,0.1,0,0];
  var MobDis = [1,0.9,0.8,0.7,0.7,0.6,0.5,0.4,0.4,0.3,0.3,0.2,0.2,0.1,0.1,0.1,0.1,0,0,0,0,0];
  //AoE Sizes
  var AoETypes = {
  Cone: ["10ft", "15ft", "20ft", "25ft", "30ft", "35ft", "40ft", "45ft", "50ft", "55ft", "60ft"],
  Cube: ["5ft", "10ft", "15ft", "20ft", "25ft", "30ft", "35ft", "40ft", "45ft", "50ft"],
  Circular: ["5ft", "10ft", "15ft", "20ft", "25ft", "30ft"],
  Line: ["30ft", "60ft", "90ft", "100ft", "120ft"]
  };

  //Change AoE Sizes
  function swapAoE() {
    var NewAoEList = AoETypes[AoEType].map(
      item => new Option(item, item.toLowerCase())
    );

    AoESizeByType.replaceChildren(...NewAoEList);
  }
  AoETypeCheck.onchange = function(event) {
    swapAoE();
    console.log("New value:", event.target.value);
  };

//print Variables and set Thrall/Bolster/FamilarFriend bonuses
  //Give UndeadCount a value if not set
  if (UndeadCount < 1) {
    var UndeadCount = 0;
  }
  //Slot Calc
  if(UndeadCount == 0){
    var ADCreate = 0;
    var ADControl = 0;
  } else {
    var ADCreate = Math.floor((UndeadCount - 1) / 2 + 3);
    var ADControl = Math.floor((UndeadCount - 4) / 2 + 3);
  };

  
  console.log("Core Variables" + "\n" + "Wizard Level: "  + WizardLevel + "\n" + "Necromancer? " + Necromancer + "\n" +"INT Modifer: " + INTMod + "\n" + "PB: " + ProfiencyBonus + "\n" + "Horde Type: " + UndeadType + "\n" + "Horde Size: " + UndeadCount + "\n" + "Familar? " + FamilarType + "\n" + "Familar Friend? " + FamilarFriend + "\n" + "BF Level: " + BFLevel);

    //Undead Thralls
  if (WizardLevel >= 6 && Necromancer == true){
    var ThrallHP = Math.floor(parseInt(WizardLevel)/2) + parseInt(INTMod);
    var ThrallDMod = INTMod.slice(1);
    var ThrallDType = "Necrotic";
    var ThrallComma = ", ";
  } else {
    var ThrallHP = 0;
    var ThrallDMod = "";
    var ThrallDType = "";
    var ThrallComma = "";
  }
  //Set Horde Stats
  if (UndeadType == "Skeleton") {
      var HordeHPSingle = Skeleton.HP + ThrallHP;
      var HordeHit = Skeleton.AtkRoll ;
      var HordeAC = Skeleton.AC;
      var HordeDDice = Skeleton.DDice;
      var HordeDMod = Skeleton.DMod;
      var HordeDType = Skeleton.DType;
    } else if (UndeadType == "Zombie") {
      var HordeHPSingle = Zombie.HP + ThrallHP;
      var HordeHit = Zombie.AtkRoll  ;
      var HordeAC = Zombie.AC;
      var HordeDDice = Zombie.DDice;
      var HordeDMod = Zombie.DMod;
      var HordeDType = Skeleton.DType;
    } else {
      var HordeHPSingle = 0;
    };
  //Death's Master (Bolster)
  if (WizardLevel >= 14 && Necromancer == true){
    var Bolster = Math.floor(parseInt(WizardLevel)/2);

  } else {
    var Bolster = 0;
  };

  //Familar Friend
  if (FamilarFriend == true){
    var FamilarFriendHP = parseInt(WizardLevel)*2
  } else {
    var FamilarFriendHP = 0
  };


  //Familar Stats
 if (FamilarType == "Skeleton") {
  var FamilarHP = Skeleton.HP + FamilarFriendHP;
  var FamilarAC = Skeleton.AC;
  var FamilarHit = Skeleton.AtkRoll;
  var FamilarDDice = Skeleton.DDice;
  var FamilarDMod = Skeleton.DMod;
  var FamilarDType = Skeleton.DType;
  var FamilarDModTotal = FamilarDMod + " " + FamilarDType + ThrallComma + ThrallDMod + " " + ThrallDType;
} else if (FamilarType == "Zombie") {
  var FamilarHP =  Zombie.HP + FamilarFriendHP;
  var FamilarAC = Zombie.AC;
  var FamilarHit = Zombie.AtkRoll;
  var FamilarDDice = Zombie.DDice;
  var FamilarDMod = Zombie.DMod;
  var FamilarDType = Zombie.DType;
  var FamilarDModTotal = FamilarDMod + " " + FamilarDType + ThrallComma + ThrallDMod + " " + ThrallDType;
} else {
  var FamilarHP = 0;
  var FamilarAC = 0;
  var FamilarDDice = "0d0";
  var FamilarDMod = "";
  var FamilarDType = "";
}
  //Battle Familar
if (BFLevel > 1) {
  if (BFTypeBrute == true) {
    var FamilarTempHP = BattleFamilar.HP + 10;
    var FamilarAC = BattleFamilar.AC + 2;
  } else {
    var FamilarTempHP = BattleFamilar.HP;
    var FamilarAC = BattleFamilar.AC;
  }
  var FamilarDDice = BattleFamilar.DDice;
  var FamilarDMod = " + " + BattleFamilar.DMod + " " + BattleFamilar.DType + ThrallDMG;
  var FamilarHit = BattleFamilar.AtkRoll;
}
console.log("Other Variables" + "\n" + "Thrall HP " + ThrallHP + "\n" + "Thrall DMG " + ThrallDMod + "\n" + "Bolster " + Bolster + "\n" + "Familar Friend HP " + FamilarFriendHP);

//Horde Info
var HordeHPTotal = UndeadCount * HordeHPSingle;
var HordeHPCurrent = HordeHPTotal - HordeDMGTotal;
var HordeCountLiving = Math.ceil(HordeHPCurrent / HordeHPSingle);
var HordeHPRemainder = HordeHPCurrent - ((HordeCountLiving - 1 ) * HordeHPSingle);
var HordeDModTotal = HordeDMod + " " + HordeDType + ThrallComma + ThrallDMod + " " + ThrallDType;

//Familar Info
var FamilarHPCurrent = FamilarHP - FamilarDMGTotal;


//Hit Calc
var AdjustedAC = TargetAC - HordeHit
if (AdjustedAC <= 0) {
  var AdjustedAC = 0
}
if (Advantage == "Advantage") {
  var MobResult = MobAdv[AdjustedAC + 1]
} else if (Advantage == "Disadvantage") {
  var MobResult = MobDis[AdjustedAC + 1]
} else {
  var MobResult = MobBase[AdjustedAC + 1]
};
var HitCountPercent = MobResult * 100 + "%";
var HitCount = Math.round(MobResult * HordeCountLiving);


//Damage Calc
//Horde
var HordeDDiceCount = Number(HordeDDice[0]);
var HordeDDiceSize = Number(HordeDDice[2]);
if (UndeadCount == 0 || HitCount <= 0){
  var HordeDamageSingle = 0
} else {
  var HordeDamageSingle = ((HordeDDiceCount + HordeDDiceSize) / 2) + HordeDMod + Number(ThrallDMod);
}
var HordeDamageTotal = HordeDamageSingle * HitCount;

//AoE Damge Calcs



//Display
document.getElementById("HordeTypeDisplay").textContent = UndeadType;
document.getElementById("UndeadCountDisplay").textContent = HordeCountLiving;
document.getElementById("HordeHPSingleDisplay").textContent = HordeHPRemainder;
document.getElementById("HordeHPTotalDisplay").textContent = HordeHPCurrent;
document.getElementById("HordeACDisplay").textContent = HordeAC;
document.getElementById("HordeDDiceDisplay").textContent = HordeDDice;
document.getElementById("HordeDModDisplay").textContent = HordeDModTotal;
document.getElementById("SlotsToDisplay").textContent = ADCreate + "/" + ADControl;
document.getElementById("NumberOfHitsPercentDisplay").textContent = HitCountPercent;
document.getElementById("NumberOfHitsCountDisplay").textContent = HitCount;
document.getElementById("DamageDealtSingleDisplay").textContent = HordeDamageSingle;
document.getElementById("DamageDealtTotalDisplay").textContent = HordeDamageTotal;

document.getElementById("FamilarTypeDisplay").textContent = FamilarType;
document.getElementById("FamilarHPDisplay").textContent = FamilarHPCurrent;
document.getElementById("FamilarTempHPDisplay").textContent = FamilarTempHP;
document.getElementById("FamilarACDisplay").textContent = FamilarAC;
document.getElementById("FamilarDDiceDisplay").textContent = FamilarDDice;
document.getElementById("FamilarDModDisplay").textContent = FamilarDModTotal;
});
