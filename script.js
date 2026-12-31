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
  var  FamiliarType = document.getElementById("FamiliarTypeSelect").value;
  var  FamiliarFriend = document.getElementById("FamiliarFriendSelect").checked;
  var  BFLevel = document.getElementById("BFLevelSelect").value;
  var  BFTypeBrute = document.getElementById("BruteSelect").checked;
  var  HordeDamageTaken = document.getElementById("HordeDamageTaken").value;
  var  FamiliarDamageTaken = document.getElementById("FamiliarDamageTaken").value;
  var  DamageMode = document.getElementById("DamageMode").value;
  var  Advantage = document.getElementById("AdvantageType").value;
  var  TargetAC = document.getElementById("TargetAC").value;
  var  AoEDensity = document.getElementById("AoEDensity").value;
  var  AoETypeCheck = document.getElementById("AoEType");
  var  AoEType = document.getElementById("AoEType").value;
  var  AoESizeByType = document.getElementById("AoESize");
  var  AoESize = document.getElementById("AoESize").value;
  var  AoEQuickCalc = document.getElementById("AoEQuickCalc").value;
  var  BolsterSelect = document.getElementById("BolsterSelect").checked;

//Damage Math
  //Horde
  var HordeDMGTotal = HordeDamageTaken.trim().split(/\r?\n/).reduce((sum, line) => sum + (Number(line) || 0), 0);
  //Familiar
  var FamiliarDMGTotal = FamiliarDamageTaken.trim().split(/\r?\n/).reduce((sum, line) => sum + (Number(line) || 0), 0);
 

//Data
  //PCs
  var ProfiencyBonusArray = [2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,6,6,6,6];
  var ProfiencyBonus = ProfiencyBonusArray[WizardLevel - 1];
  //Skeleton
  var Skeleton = { HP: 13, AC: 14, AtkRoll: 5, DDice: "1d6", DMod: 3, DType: "Piercing" };
  //Zombie
  var Zombie = { HP: 15, AC: 8, AtkRoll: 3, DDice: "1d6", DMod: 1, DType: "Bludgeoning" };
  //Battle Familiar
  var BattleFamiliar = { HP: 10 + (BFLevel * 5), BruteHP: 10, AC: 11 + Number(BFLevel), AtkRoll: INTMod + ProfiencyBonus, DDice: "1d8", DMod: 3 + Number(BFLevel), DType: "Force" };
  //Mob Results
  var MobBase = [1,1,0.9,0.9,0.8,0.8,0.7,0.7,0.6,0.6,0.5,0.5,0.4,0.4,0.3,0.3,0.2,0.2,0.1,0.1,0,0];
  var MobAdv = [1,1,1,1,1,1,0.9,0.9,0.9,0.8,0.8,0.7,0.7,0.6,0.5,0.5,0.4,0.3,0.2,0.1,0,0];
  var MobDis = [1,0.9,0.8,0.7,0.7,0.6,0.5,0.4,0.4,0.3,0.3,0.2,0.2,0.1,0.1,0.1,0.1,0,0,0,0,0];
  //AoE Sizes
  var AoETypes = {
  Cone: ["10ft", "15ft", "20ft", "25ft", "30ft", "35ft", "40ft", "45ft", "50ft", "55ft", "60ft"],
  Cube: ["5ft", "10ft", "15ft", "20ft", "25ft", "30ft", "35ft", "40ft", "45ft", "50ft"],
  Circular: ["5ft", "10ft", "15ft", "20ft", "25ft", "30ft"],
  Line: ["30ft, 5ft", "30ft, 10ft","60ft, 5ft", "90ft, 5ft", "100ft, 5ft", "60ft, 10ft", "120ft, 5ft", "90ft, 10ft", "100ft, 10ft", "120ft, 10ft"]
  };
  var ConeHit = [1,1,2,3,5,5,8,8,9,10,12];
  var CubeHit = [1,1,2,4,6,8,10,12,16,20];
  var CircHit = [1,3,6,10,16,20];
  var LineHit = [2,3,3,4,4,5,5,8,8,10];
  //AoE Density Value
  var DensityLow = 0.75
  var DensityHigh = 1.25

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

//print Variables and set Thrall/Bolster/FamiliarFriend bonuses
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

  
  console.log("Core Variables" + "\n" + "Wizard Level: "  + WizardLevel + "\n" + "Necromancer? " + Necromancer + "\n" +"INT Modifer: " + INTMod + "\n" + "PB: " + ProfiencyBonus + "\n" + "Horde Type: " + UndeadType + "\n" + "Horde Size: " + UndeadCount + "\n" + "Familiar? " + FamiliarType + "\n" + "Familiar Friend? " + FamiliarFriend + "\n" + "BF Level: " + BFLevel);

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
    var BolsterValue = Math.floor(parseInt(WizardLevel)/2);

  } else {
    var BolsterValue = 0;
  };

  //Familiar Friend
  if (FamiliarFriend == true){
    var FamiliarFriendHP = parseInt(WizardLevel)*2
  } else {
    var FamiliarFriendHP = 0
  };


  //Familiar Stats
 if (FamiliarType == "Skeleton") {
  var FamiliarHP = Skeleton.HP + FamiliarFriendHP;
  var FamiliarAC = Skeleton.AC;
  var FamiliarHit = Skeleton.AtkRoll;
  var FamiliarDDice = Skeleton.DDice;
  var FamiliarDMod = Skeleton.DMod;
  var FamiliarDType = Skeleton.DType;
  var FamiliarDModTotal = FamiliarDMod + " " + FamiliarDType + ThrallComma + ThrallDMod + " " + ThrallDType;
} else if (FamiliarType == "Zombie") {
  var FamiliarHP =  Zombie.HP + FamiliarFriendHP;
  var FamiliarAC = Zombie.AC;
  var FamiliarHit = Zombie.AtkRoll;
  var FamiliarDDice = Zombie.DDice;
  var FamiliarDMod = Zombie.DMod;
  var FamiliarDType = Zombie.DType;
  var FamiliarDModTotal = FamiliarDMod + " " + FamiliarDType + ThrallComma + ThrallDMod + " " + ThrallDType;
} else {
  var FamiliarHP = 0;
  var FamiliarAC = 0;
  var FamiliarDDice = "0d0";
  var FamiliarDMod = "";
  var FamiliarDType = "";
}
  //Battle Familiar
if (BFLevel > 1) {
  if (BFTypeBrute == true) {
    var FamiliarTempHP = BattleFamiliar.HP + 10;
    var FamiliarAC = BattleFamiliar.AC + 2;
  } else {
    var FamiliarTempHP = BattleFamiliar.HP;
    var FamiliarAC = BattleFamiliar.AC;
  }
  var FamiliarAtkCount = "Familiar Attack per turn: " + Math.floor(BFLevel / 2)
  var FamiliarDDice = BattleFamiliar.DDice;
  var FamiliarDMod = " + " + BattleFamiliar.DMod + " " + BattleFamiliar.DType + ThrallComma + ThrallDMod + " " + ThrallDType;
  var FamiliarHit = BattleFamiliar.AtkRoll;
} else {
  var FamiliarAtkCount = ""
}
console.log("Other Variables" + "\n" + "Thrall HP " + ThrallHP + "\n" + "Thrall DMG " + ThrallDMod + "\n" + "Bolster " + BolsterValue + "\n" + "Familiar Friend HP " + FamiliarFriendHP);

//OVERRIDES
//Not Implimented
//OVERRIDES

//Horde Info
var HordeHPTotal = UndeadCount * HordeHPSingle;
var HordeHPCurrent = HordeHPTotal - HordeDMGTotal;
var HordeCountLiving = Math.ceil(HordeHPCurrent / HordeHPSingle);
var HordeHPRemainder = HordeHPCurrent - ((HordeCountLiving - 1 ) * HordeHPSingle);
var HordeDModTotal = HordeDMod + " " + HordeDType + ThrallComma + ThrallDMod + " " + ThrallDType;
if (BolsterSelect == true) {
  var HordeBolster = BolsterValue + " Temp HP each (" + BolsterValue * HordeCountLiving + " total)" 
}


//Familiar Info
var FamiliarHPCurrent = FamiliarHP - FamiliarDMGTotal;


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
var AoESizePosition = AoESizeByType.selectedIndex;
if (AoEType !== "Line") {
  if (AoEType == "Cone") {
    var AoEHit = ConeHit[AoESizePosition];
  } else if (AoEType == "Cube") {
    var AoEHit = CubeHit[AoESizePosition];
  } else if (AoEType == "Circular") {
    var AoEHit = CircHit[AoESizePosition];
  };
} else {
  var AoEHit = LineHit[AoESizePosition];
};
//AoE Density Modifer
if (AoEDensity == "Low") {
  AoEHit = Math.round(AoEHit * DensityLow);
} else if (AoEDensity == "High") {
  AoEHit = Math.round(AoEHit * DensityHigh);
}
//AoEs cant hit the dead
if (AoEHit > HordeCountLiving) {
  var AoEHit = HordeCountLiving;
};
//AoE Quick Calc
var AoEQuickCalcResult = AoEQuickCalc * AoEHit
if (Number.isNaN(AoEQuickCalcResult)) {
  AoEQuickCalcResult = ""
}

//Display
document.getElementById("HordeTypeDisplay").textContent = UndeadType;
document.getElementById("UndeadCountDisplay").textContent = HordeCountLiving;
document.getElementById("HordeHPSingleDisplay").textContent = HordeHPRemainder;
document.getElementById("HordeHPTotalDisplay").textContent = HordeHPCurrent;
document.getElementById("HordeACDisplay").textContent = HordeAC;
document.getElementById("BolsterDisplay").textContent = HordeBolster;
document.getElementById("HordeDDiceDisplay").textContent = HordeDDice;
document.getElementById("HordeDModDisplay").textContent = HordeDModTotal;
document.getElementById("SlotsToDisplay").textContent = ADCreate + "/" + ADControl;
document.getElementById("NumberOfHitsPercentDisplay").textContent = HitCountPercent;
document.getElementById("NumberOfHitsCountDisplay").textContent = HitCount;
document.getElementById("DamageDealtSingleDisplay").textContent = HordeDamageSingle;
document.getElementById("DamageDealtTotalDisplay").textContent = HordeDamageTotal;
document.getElementById("AoEHitDisplay").textContent = AoEHit;
document.getElementById("AoEQuickCalcDisplay").textContent = AoEQuickCalcResult;

document.getElementById("FamiliarTypeDisplay").textContent = FamiliarType;
document.getElementById("FamiliarHPDisplay").textContent = FamiliarHPCurrent;
document.getElementById("FamiliarTempHPDisplay").textContent = FamiliarTempHP;
document.getElementById("FamiliarACDisplay").textContent = FamiliarAC;
document.getElementById("BFAttackCountDisplay").textContent = FamiliarAtkCount;
document.getElementById("FamiliarDDiceDisplay").textContent = FamiliarDDice;
document.getElementById("FamiliarDModDisplay").textContent = FamiliarDModTotal;
});
