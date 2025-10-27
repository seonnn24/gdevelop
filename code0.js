gdjs.L1Code = {};
gdjs.L1Code.localVariables = [];
gdjs.L1Code.GDbackgroundObjects1= [];
gdjs.L1Code.GDbackgroundObjects2= [];
gdjs.L1Code.GDendObjects1= [];
gdjs.L1Code.GDendObjects2= [];
gdjs.L1Code.GDplatformObjects1= [];
gdjs.L1Code.GDplatformObjects2= [];
gdjs.L1Code.GDplayerObjects1= [];
gdjs.L1Code.GDplayerObjects2= [];
gdjs.L1Code.GDCoin_9595GoldObjects1= [];
gdjs.L1Code.GDCoin_9595GoldObjects2= [];
gdjs.L1Code.GDscore_9595imgObjects1= [];
gdjs.L1Code.GDscore_9595imgObjects2= [];
gdjs.L1Code.GDscoreObjects1= [];
gdjs.L1Code.GDscoreObjects2= [];
gdjs.L1Code.GDenemyObjects1= [];
gdjs.L1Code.GDenemyObjects2= [];


gdjs.L1Code.mapOfGDgdjs_9546L1Code_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.L1Code.GDplayerObjects1});
gdjs.L1Code.mapOfGDgdjs_9546L1Code_9546GDenemyObjects1Objects = Hashtable.newFrom({"enemy": gdjs.L1Code.GDenemyObjects1});
gdjs.L1Code.mapOfGDgdjs_9546L1Code_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.L1Code.GDplayerObjects1});
gdjs.L1Code.mapOfGDgdjs_9546L1Code_9546GDCoin_95959595GoldObjects1Objects = Hashtable.newFrom({"Coin_Gold": gdjs.L1Code.GDCoin_9595GoldObjects1});
gdjs.L1Code.mapOfGDgdjs_9546L1Code_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.L1Code.GDplayerObjects1});
gdjs.L1Code.mapOfGDgdjs_9546L1Code_9546GDendObjects1Objects = Hashtable.newFrom({"end": gdjs.L1Code.GDendObjects1});
gdjs.L1Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.L1Code.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.L1Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.L1Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.L1Code.GDplayerObjects1[k] = gdjs.L1Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.L1Code.GDplayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10927204);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.L1Code.GDplayerObjects1 */
{for(var i = 0, len = gdjs.L1Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.L1Code.GDplayerObjects1[i].getBehavior("Animation").setAnimationIndex(gdjs.L1Code.GDplayerObjects1[i].getBehavior("Animation").getAnimationIndex() + (1));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.L1Code.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.L1Code.GDplayerObjects1.length;i<l;++i) {
    if ( !(gdjs.L1Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs.L1Code.GDplayerObjects1[k] = gdjs.L1Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.L1Code.GDplayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10927604);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.L1Code.GDplayerObjects1 */
{for(var i = 0, len = gdjs.L1Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.L1Code.GDplayerObjects1[i].getBehavior("Animation").setAnimationIndex(gdjs.L1Code.GDplayerObjects1[i].getBehavior("Animation").getAnimationIndex() + (0));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.L1Code.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.L1Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.L1Code.GDplayerObjects1[i].getY() > 1080 ) {
        isConditionTrue_0 = true;
        gdjs.L1Code.GDplayerObjects1[k] = gdjs.L1Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.L1Code.GDplayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.L1Code.GDplayerObjects1 */
{for(var i = 0, len = gdjs.L1Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.L1Code.GDplayerObjects1[i].setPosition(58,824);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("enemy"), gdjs.L1Code.GDenemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.L1Code.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.L1Code.mapOfGDgdjs_9546L1Code_9546GDplayerObjects1Objects, gdjs.L1Code.mapOfGDgdjs_9546L1Code_9546GDenemyObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.L1Code.GDplayerObjects1 */
{for(var i = 0, len = gdjs.L1Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.L1Code.GDplayerObjects1[i].setPosition(58,824);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Coin_Gold"), gdjs.L1Code.GDCoin_9595GoldObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.L1Code.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.L1Code.mapOfGDgdjs_9546L1Code_9546GDplayerObjects1Objects, gdjs.L1Code.mapOfGDgdjs_9546L1Code_9546GDCoin_95959595GoldObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.L1Code.GDCoin_9595GoldObjects1 */
gdjs.copyArray(runtimeScene.getObjects("score"), gdjs.L1Code.GDscoreObjects1);
{for(var i = 0, len = gdjs.L1Code.GDCoin_9595GoldObjects1.length ;i < len;++i) {
    gdjs.L1Code.GDCoin_9595GoldObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.L1Code.GDscoreObjects1.length ;i < len;++i) {
    gdjs.L1Code.GDscoreObjects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("end"), gdjs.L1Code.GDendObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.L1Code.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.L1Code.mapOfGDgdjs_9546L1Code_9546GDplayerObjects1Objects, gdjs.L1Code.mapOfGDgdjs_9546L1Code_9546GDendObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "end", false);
}
}

}


};

gdjs.L1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.L1Code.GDbackgroundObjects1.length = 0;
gdjs.L1Code.GDbackgroundObjects2.length = 0;
gdjs.L1Code.GDendObjects1.length = 0;
gdjs.L1Code.GDendObjects2.length = 0;
gdjs.L1Code.GDplatformObjects1.length = 0;
gdjs.L1Code.GDplatformObjects2.length = 0;
gdjs.L1Code.GDplayerObjects1.length = 0;
gdjs.L1Code.GDplayerObjects2.length = 0;
gdjs.L1Code.GDCoin_9595GoldObjects1.length = 0;
gdjs.L1Code.GDCoin_9595GoldObjects2.length = 0;
gdjs.L1Code.GDscore_9595imgObjects1.length = 0;
gdjs.L1Code.GDscore_9595imgObjects2.length = 0;
gdjs.L1Code.GDscoreObjects1.length = 0;
gdjs.L1Code.GDscoreObjects2.length = 0;
gdjs.L1Code.GDenemyObjects1.length = 0;
gdjs.L1Code.GDenemyObjects2.length = 0;

gdjs.L1Code.eventsList0(runtimeScene);
gdjs.L1Code.GDbackgroundObjects1.length = 0;
gdjs.L1Code.GDbackgroundObjects2.length = 0;
gdjs.L1Code.GDendObjects1.length = 0;
gdjs.L1Code.GDendObjects2.length = 0;
gdjs.L1Code.GDplatformObjects1.length = 0;
gdjs.L1Code.GDplatformObjects2.length = 0;
gdjs.L1Code.GDplayerObjects1.length = 0;
gdjs.L1Code.GDplayerObjects2.length = 0;
gdjs.L1Code.GDCoin_9595GoldObjects1.length = 0;
gdjs.L1Code.GDCoin_9595GoldObjects2.length = 0;
gdjs.L1Code.GDscore_9595imgObjects1.length = 0;
gdjs.L1Code.GDscore_9595imgObjects2.length = 0;
gdjs.L1Code.GDscoreObjects1.length = 0;
gdjs.L1Code.GDscoreObjects2.length = 0;
gdjs.L1Code.GDenemyObjects1.length = 0;
gdjs.L1Code.GDenemyObjects2.length = 0;


return;

}

gdjs['L1Code'] = gdjs.L1Code;
