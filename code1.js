gdjs.endCode = {};
gdjs.endCode.localVariables = [];
gdjs.endCode.GDEndScreenObjects1= [];
gdjs.endCode.GDEndScreenObjects2= [];
gdjs.endCode.GDNewSpriteObjects1= [];
gdjs.endCode.GDNewSpriteObjects2= [];


gdjs.endCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("EndScreen"), gdjs.endCode.GDEndScreenObjects1);
{for(var i = 0, len = gdjs.endCode.GDEndScreenObjects1.length ;i < len;++i) {
    gdjs.endCode.GDEndScreenObjects1[i].getBehavior("Text").setText("You've got" + " " + gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(0)) + " " + "points!");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(0);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "L1", false);
}
}

}


};

gdjs.endCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.endCode.GDEndScreenObjects1.length = 0;
gdjs.endCode.GDEndScreenObjects2.length = 0;
gdjs.endCode.GDNewSpriteObjects1.length = 0;
gdjs.endCode.GDNewSpriteObjects2.length = 0;

gdjs.endCode.eventsList0(runtimeScene);
gdjs.endCode.GDEndScreenObjects1.length = 0;
gdjs.endCode.GDEndScreenObjects2.length = 0;
gdjs.endCode.GDNewSpriteObjects1.length = 0;
gdjs.endCode.GDNewSpriteObjects2.length = 0;


return;

}

gdjs['endCode'] = gdjs.endCode;
