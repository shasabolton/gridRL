//Using PredictiveGridWorld. Try explicitly putting in model that predicts next state
//Train that first
//Then pass its output to model that chooses action to take next rather than now
//ANNAgent has had a 2 neuron bottle neck added. See if It learns next state here implicitly
// try adding unnishment barrier
///try edit learning rate in model (0.001 when not specified)
//try large target update. 500 - 1000 rather than 10- 100
//works if roportional reward and zero discount
//works with wide and 0.7 discount and 500 update target

class GridWorld{
  constructor(rows,cols){
    this.observationSpace = {shape:[2]};
    this.actionSpace = {actions:[[-1,-1],[-1,0],[-1,1],
                        [0,-1], [0,0], [0,1],
                        [1,-1], [1,0], [1,1]
                       ],
                        shape:[9]};
    this.rows = rows;
    this.cols = cols;
    this.distance = 0;
    this.actionIndex;// use for propulson reward screnaio only
    this.reset();
    this.makeGui();
    this.render();
  }
  
  reset(){
    this.row = 1;
    this.col = 1;
  }
  
   
  observe(){
    return [this.row, this.col];
  }
  
  act(actionIndex){
    this.actionIndex = actionIndex;
    this.row += this.actionSpace.actions[actionIndex][0];
    if(this.row < 0){this.row = 0;}
    else if(this.row >=this.rows){this.row = this.rows-1;}
    this.col += this.actionSpace.actions[actionIndex][1];
    if(this.col < 0){this.col = 0;}
    else if(this.col >=this.cols){this.col = this.cols-1;}
    
    if(this.row === 0 && actionIndex === 3 && this.col!=0){
     this.distance++; 
    }
    else{
      this.distance = 0;
    }
    
  }
  
  getReward(){
   
    /*
    //broad middle
     if(Math.abs(this.row - 5) <2  && Math.abs(this.col - 5) <2){
      this.reward = 1;
    }
    else{this.reward = 0;}
    */
    
    //propulsion
    
    this.reward = 0;
    if(this.row === 0){
      if(this.actionIndex === 3){ //goes left at top
          this.reward = 1;                   
      }
      else{
        this.reward = -1;
      }
      if(this.col === 0){
        this.reward = -2;
      }
    }
    else{
      this.reward = 0;
    }
    
    //this.reward = this.distance;
    
 
    return this.reward;
  }
  
  randomAction(){
    return Math.floor(Math.random()*this.actionSpace.actions.length);
  }
  
  setPosFromEvent(e){
    var divXY = e.target.getBoundingClientRect();
    var row = Math.floor((e.clientY - divXY.y)/this.scaler);
    var col =  Math.floor((e.clientX - divXY.x)/this.scaler);
    this.row = row;
    this.col = col;
    this.render();
  }
  
  makeGui(){
    this.scaler = 20;
    this.boundary = document.createElement("div");
    this.boundary.style.width = this.cols*this.scaler+"px";
    this.boundary.style.height = this.rows*this.scaler +"px";
    this.boundary.style.border = "2px solid black";
    this.boundary.style.position = "relative";
    document.body.append(this.boundary);
    this.boundary.addEventListener("click", this.setPosFromEvent.bind(this));
    this.marker = document.createElement("div");
    this.marker.style.width = this.scaler+"px";
    this.marker.style.height =this.scaler +"px";
    this.marker.style.border = "2px solid black";
    this.marker.style.position = "absolute";
    this.marker.style.boxSizing = "border-box";    
    this.boundary.append(this.marker);
    
    this.resetButton = document.createElement("button");
    document.body.append(this.resetButton);
    this.resetButton.innerHTML = "reset";
    this.resetButton.addEventListener("click", this.resetAndRender.bind(this));
    
    this.rewardDisplay = document.createElement("span");
    document.body.append(this.rewardDisplay);
  }
  
  resetAndRender(){
    this.reset();
    this.render();
  }
  
  render(){
    this.marker.style.left = this.scaler*this.col + "px";
    this.marker.style.top = this.scaler*this.row + "px";
    this.rewardDisplay.innerHTML = "reward " + this.reward;
  }
  
}












class PredictiveGridWorld{
  constructor(rows,cols){
    this.observationSpace = {shape:[3]};//row,col,currentActionIndex
    this.actionSpace = {actions:[[-1,-1],[-1,0],[-1,1],
                        [0,-1], [0,0], [0,1],
                        [1,-1], [1,0], [1,1]
                       ],
                        shape:[9]};
    this.rows = rows;
    this.cols = cols;
    this.reset();
    this.makeGui();
    this.render();
  }
  
  reset(){
    this.row = 1;
    this.col = 1;
    this.actionIndex = 4;//still
  }
  
   
  observe(){
    return [this.row, this.col, this.actionIndex];
  }
  
  act(nextActionIndex){
    
    this.row += this.actionSpace.actions[this.actionIndex][0];
    if(this.row < 0){this.row = 0;}
    else if(this.row >=this.rows){this.row = this.rows-1;}
    this.col += this.actionSpace.actions[this.actionIndex][1];
    if(this.col < 0){this.col = 0;}
    else if(this.col >=this.cols){this.col = this.cols-1;}   
    
    this.actionIndex = nextActionIndex;
    
  }
  
  getReward(){
   
    
    //broad middle
     if(Math.abs(this.row - 5) <2  && Math.abs(this.col - 5) <2){//if(Math.abs(this.row - (this.rows-1)) <2  && Math.abs(this.col - (this.cols-1)) <2){
      this.reward = 1;
    }
    else{this.reward = 0;}
    
    
    //propulsion
    /*
    this.reward = 0;
    if(this.row === 0){
      if(this.actionIndex === 3){ //goes left at top
          this.reward = 1;                   
      }
      else{
        this.reward = -1;
      }
      if(this.col === 0){
        this.reward = -2;
      }
    }
    else{
      this.reward = 0;
    }
    */
    
 
    return this.reward;
  }
  
  randomAction(){
    return Math.floor(Math.random()*this.actionSpace.actions.length);
  }
  
  setPosFromEvent(e){
    var divXY = e.target.getBoundingClientRect();
    var row = Math.floor((e.clientY - divXY.y)/this.scaler);
    var col =  Math.floor((e.clientX - divXY.x)/this.scaler);
    this.row = row;
    this.col = col;
    this.render();
  }
  
  makeGui(){
    this.scaler = 20;
    this.boundary = document.createElement("div");
    this.boundary.style.width = this.cols*this.scaler+"px";
    this.boundary.style.height = this.rows*this.scaler +"px";
    this.boundary.style.border = "2px solid black";
    this.boundary.style.position = "relative";
    document.body.append(this.boundary);
    this.boundary.addEventListener("click", this.setPosFromEvent.bind(this));
    this.marker = document.createElement("div");
    this.marker.style.width = this.scaler+"px";
    this.marker.style.height =this.scaler +"px";
    this.marker.style.border = "2px solid black";
    this.marker.style.position = "absolute";
    this.marker.style.boxSizing = "border-box";    
    this.boundary.append(this.marker);
    
    this.resetButton = document.createElement("button");
    document.body.append(this.resetButton);
    this.resetButton.innerHTML = "reset";
    this.resetButton.addEventListener("click", this.resetAndRender.bind(this));
    
    this.rewardDisplay = document.createElement("span");
    document.body.append(this.rewardDisplay);
  }
  
  resetAndRender(){
    this.reset();
    this.render();
  }
  
  render(){
    this.marker.style.left = this.scaler*this.col + "px";
    this.marker.style.top = this.scaler*this.row + "px";
    this.rewardDisplay.innerHTML = "reward " + this.reward;
  }
  
}





class ANNAgent{//shapes must be tensors?
    constructor(stateShape, actionShape){//
      
      this.model = this.makeModel(stateShape, actionShape);
      this.targetModel = this.makeModel(stateShape, actionShape);
      this.modelWeightsToTarget();
      this.memory = [];
      this.memorySize = 9801;//1089;//1089=11x11x9;  
      this.minMemorySize = 100;
      this.specificMemory = {};
      //this.learningRate = 0.9;
      this.discount = 0.7;//0.7;
      this.batchSize = 8;//8;
      this.stepsToUpdateTarget = 500;
      this.steps = 0;
      this.stepsUntilTrain = 1;//4;
      this.epsilon = 1;
      this.epsilonDecayFactor = 1;//0.9995
      

    }
  
  
    makeModel(stateShape, actionShape){
      var init = 'heNormal';
      var model = tf.sequential();
      model.add(tf.layers.dense({inputShape:stateShape, units:10, useBias:true,activation: 'relu', kernelInitializer:this.init}));
      model.add(tf.layers.dense({units:10, activation:'relu', useBias:true, kernelInitializer:this.init}));
      model.add(tf.layers.dense({units: actionShape[0], useBias:true, activation:'linear', kernelInitializer:this.init}));
      model.compile({loss:'meanSquaredError', optimizer:'adam'});//huberLoss
      return model;
    }
  
    modelWeightsToTarget(){
      this.targetModel.setWeights(this.model.getWeights());
    }  
  
    predict(model,observation){
      var encodedReshaped = tf.tensor2d(observation,[1,observation.length]);
      var predicted = tf.tidy( ()=> model.predict(encodedReshaped).arraySync()[0]);
      return predicted;
    }
  
    addToMemory(transitionData){
      var key = this.key(transitionData.observation, transitionData.actionIndex);
      this.specificMemory[key] = transitionData;
      this.memory = [];
      for(const transition in this.specificMemory){
        this.memory.push(this.specificMemory[transition]);
      }  
      //this.memory.push(transitionData);
     
    }  
  
    learnFromLastTransition(){
      var transition = this.memory[this.memory.length - 1];
      var observation = transition.observation;
      var actionIndex = transition.actionIndex;
      var reward = transition.reward;
      var nextObservation = transition.nextObservation;
      var Qs = this.predict(this.model,observation); 
      var nextQs = this.predict(this.targetModel,nextObservation); 
      var Q = Qs[actionIndex];
      var newQ = Q + this.learningRate * (reward + this.discount*getMaxAndIndex(nextQs).max - Q);
      Qs[actionIndex] = newQ;
      this.fitOneTransition(this.model,observation,Qs);
    }
  
    learn(){
      if(this.steps % this.stepsUntilTrain === 0 && this.memory.length>=this.minMemorySize){
        
          if(this.memory.length>this.memorySize){
            this.memory.shift();
          }
          var batch = this.getBatch(this.memory,this.batchSize);
          var xs = [];
          var ys = [];
          for(var i = 0; i< batch.length; i++){
            var transition = batch[i];
            var observation = transition.observation;
            var actionIndex = transition.actionIndex;
            var reward = transition.reward;
            var nextObservation = transition.nextObservation;
            var Qs = this.predict(this.model,observation); 
            var nextQs = this.predict(this.targetModel,nextObservation); 
            var Q = Qs[actionIndex];
           // var newQ = Q + this.learningRate * (reward + this.discount*getMaxAndIndex(nextQs).max - Q);
            var newQ = reward + this.discount*getMaxAndIndex(nextQs).max;
            Qs[actionIndex] = newQ;
            xs.push(observation);
            ys.push(Qs);
          }      
          this.fitFromBatch(this.model,xs,ys);
          this.decayEpsilon();
         // console.log(this.steps);
        }
      
        if(this.steps % this.stepsToUpdateTarget === 0){
          this.modelWeightsToTarget();
        }
      
    }
   
    async  fitFromBatch(model,x,y){
      var xs = tf.tensor2d(x,[x.length,x[0].length]);
      var ys = tf.tensor2d(y,[y.length,y[0].length]);
      await model.fit(xs,ys).then(info => {
        //console.log(model.getWeights()[0].dataSync());
      });
    }
  
  
  async  fitOneTransition(model,x,y){
      var xs = tf.tensor2d(x,[1,x.length]);
      var ys = tf.tensor2d(y,[1,y.length]);
      await model.fit(xs,ys).then(info => {
        //console.log(model.getWeights()[0].dataSync());
      });
    }
  
  getBatch(arr,size){
   
    var shuffled = arr.slice(0), i = arr.length, temp, index;
    while (i--) {
        index = Math.floor((i + 1) * Math.random());
        temp = shuffled[index];
        shuffled[index] = shuffled[i];
        shuffled[i] = temp;
    }
    return shuffled.slice(0, size);

  }
  
  decayEpsilon(){
    this.epsilon = this.epsilonDecayFactor * this.epsilon;
    console.log(this.epsilon);
  }
  
   key(observation,actionIndex){
      var key = "state";
      for(var i = 0; i< observation.length; i++){
        key += "-" + observation[i];
      }
      key += "-action-" +actionIndex;
      return key;
    }
  
  
 }










class PredictiveANNAgent{//shapes must be tensors?
    constructor(stateShape, actionShape){//
      
      this.model = this.makeModel(stateShape, actionShape);
      this.targetModel = this.makeModel(stateShape, actionShape);
      this.modelWeightsToTarget();
      this.memory = [];
      this.memorySize = 9801;//1089;//1089=11x11x9;  
      this.minMemorySize = 100;
      this.specificMemory = {};
      //this.learningRate = 0.9;
      this.discount = 0.7;//0.7;
      this.batchSize = 8;//8;
      this.stepsToUpdateTarget = 500;
      this.steps = 0;
      this.stepsUntilTrain = 1;//4;
      this.epsilon = 1;
      this.epsilonDecayFactor = 1;//0.9995
      

    }
  
  
    makeModel(stateShape, actionShape){
      var init = 'heNormal';
      var model = tf.sequential();
      model.add(tf.layers.dense({inputShape:stateShape, units:10, useBias:true,activation: 'relu', kernelInitializer:this.init}));
      model.add(tf.layers.dense({units:10, activation:'relu', useBias:true, kernelInitializer:this.init}));
      model.add(tf.layers.dense({units:2, activation:'relu', useBias:true, kernelInitializer:this.init}));//next state prediction
      
      model.add(tf.layers.dense({units:10, activation:'relu', useBias:true, kernelInitializer:this.init}));
      model.add(tf.layers.dense({units:10, activation:'relu', useBias:true, kernelInitializer:this.init}));
      model.add(tf.layers.dense({units: actionShape[0], useBias:true, activation:'linear', kernelInitializer:this.init}));
      model.compile({loss:'meanSquaredError', optimizer:'adam'});//huberLoss
      return model;
    }
  
   predictWithPartOfModel(inputModel, observation){
     var model = tf.sequential();
     model.add(inputModel.layers[0]);
     model.add(inputModel.layers[1]);
     model.add(inputModel.layers[2]);
     //model.add(inputModel.layers[3]);
     
     console.log("predicted next state: ", this.predict(model,observation));

   }  
  
    modelWeightsToTarget(){
      this.targetModel.setWeights(this.model.getWeights());
    }  
  
    predict(model,observation){
      var encodedReshaped = tf.tensor2d(observation,[1,observation.length]);
      var predicted = tf.tidy( ()=> model.predict(encodedReshaped).arraySync()[0]);
      return predicted;
    }
  
    addToMemory(transitionData){
      var key = this.key(transitionData.observation, transitionData.actionIndex);
      this.specificMemory[key] = transitionData;
      this.memory = [];
      for(const transition in this.specificMemory){
        this.memory.push(this.specificMemory[transition]);
      }  
      //this.memory.push(transitionData);
     
    }  
  
    learnFromLastTransition(){
      var transition = this.memory[this.memory.length - 1];
      var observation = transition.observation;
      var actionIndex = transition.actionIndex;
      var reward = transition.reward;
      var nextObservation = transition.nextObservation;
      var Qs = this.predict(this.model,observation); 
      var nextQs = this.predict(this.targetModel,nextObservation); 
      var Q = Qs[actionIndex];
      var newQ = Q + this.learningRate * (reward + this.discount*getMaxAndIndex(nextQs).max - Q);
      Qs[actionIndex] = newQ;
      this.fitOneTransition(this.model,observation,Qs);
    }
  
    learn(){
      if(this.steps % this.stepsUntilTrain === 0 && this.memory.length>=this.minMemorySize){
        
          if(this.memory.length>this.memorySize){
            this.memory.shift();
          }
          var batch = this.getBatch(this.memory,this.batchSize);
          var xs = [];
          var ys = [];
          for(var i = 0; i< batch.length; i++){
            var transition = batch[i];
            var observation = transition.observation;
            var actionIndex = transition.actionIndex;
            var reward = transition.reward;
            var nextObservation = transition.nextObservation;
            var Qs = this.predict(this.model,observation); 
            var nextQs = this.predict(this.targetModel,nextObservation); 
            var Q = Qs[actionIndex];
           // var newQ = Q + this.learningRate * (reward + this.discount*getMaxAndIndex(nextQs).max - Q);
            var newQ = reward + this.discount*getMaxAndIndex(nextQs).max;
            Qs[actionIndex] = newQ;
            xs.push(observation);
            ys.push(Qs);
          }      
          this.fitFromBatch(this.model,xs,ys);
          this.decayEpsilon();
         // console.log(this.steps);
        }
      
        if(this.steps % this.stepsToUpdateTarget === 0){
          this.modelWeightsToTarget();
        }
      
    }
   
    async  fitFromBatch(model,x,y){
      var xs = tf.tensor2d(x,[x.length,x[0].length]);
      var ys = tf.tensor2d(y,[y.length,y[0].length]);
      await model.fit(xs,ys).then(info => {
        //console.log(model.getWeights()[0].dataSync());
      });
    }
  
  
  async  fitOneTransition(model,x,y){
      var xs = tf.tensor2d(x,[1,x.length]);
      var ys = tf.tensor2d(y,[1,y.length]);
      await model.fit(xs,ys).then(info => {
        //console.log(model.getWeights()[0].dataSync());
      });
    }
  
  getBatch(arr,size){
   
    var shuffled = arr.slice(0), i = arr.length, temp, index;
    while (i--) {
        index = Math.floor((i + 1) * Math.random());
        temp = shuffled[index];
        shuffled[index] = shuffled[i];
        shuffled[i] = temp;
    }
    return shuffled.slice(0, size);

  }
  
  decayEpsilon(){
    this.epsilon = this.epsilonDecayFactor * this.epsilon;
    console.log(this.epsilon);
  }
  
   key(observation,actionIndex){
      var key = "state";
      for(var i = 0; i< observation.length; i++){
        key += "-" + observation[i];
      }
      key += "-action-" +actionIndex;
      return key;
    }
  
  
 }






class QTableAgent{//shapes must be tensors?
    constructor(stateShape, actionShape){//
      this.actionShape = actionShape;
      this.model = this.makeModel(stateShape, actionShape);
      this.targetModel = this.model;
      this.modelWeightsToTarget();
      this.memory = [];
      this.learningRate = 0.9;
      this.discount = 0.99;
      this.steps = 0;
      this.stepsToUpdateTarget=0;
      this.epsilon = 0.7;
      
    }
  
  
    makeModel(stateShape, actionShape){
      var table = {};
    /*  for(var state = 0 ; state< stateShape[0]; state++){
        table.push([]);
         for(var action = 0 ; action< actionShape[0]; action++){
            table[state].push(0);
         }
      }*/
      return table;
    }
  
    modelWeightsToTarget(){
      
    }  
  
    predict(model,observation){
      var key = this.key(observation);
      
      if(model.hasOwnProperty(key) === false){
        model[key] = [];
        for(var action = 0 ; action< this.actionShape[0]; action++){
            model[key].push(0);
        }
      }
     
      return model[key];;
    }
  
    addToMemory(transitionData){
      this.memory.push(transitionData);
    }   
  
    learn(){
      var transition = this.memory[this.memory.length - 1];
      var observation = transition.observation;
      var actionIndex = transition.actionIndex;
      var reward = transition.reward;
      var nextObservation = transition.nextObservation;
      var Q = this.predict(this.model,observation)[actionIndex]; 
      var nextQs = this.predict(this.model,nextObservation); 
      //var newQ = Q + this.learningRate * (reward + this.discount*getMaxAndIndex(nextQs).max - Q);
      var newQ =reward + this.discount*getMaxAndIndex(nextQs).max;
      var key = this.key(observation);
      this.model[key][actionIndex] = newQ;
      console.log(this.model);
    }
  
  
    key(observation){
      var key = "state";
      for(var i = 0; i< observation.length; i++){
        key += "-" + observation[i];
      }
      return key;
    }
  
 }



class TrainingGround{
  constructor(env){
    this.env = env;
    this.agent = new PredictiveANNAgent(this.env.observationSpace.shape,this.env.actionSpace.shape);
    this.lastPlay = Date.now();
  }
  
  step(){
  
    console.log(this.agent.steps);  
    var observation = this.env.observe();  
    var Qs = this.agent.predict(this.agent.model,observation);
    
    //See if model implicitly learns environment
    //var predictedNextState = this.agent.predictWithPartOfModel(this.agent.model, observation);

    if(document.getElementById("greedyEpsilonCheck").checked === true && Math.random()<this.agent.epsilon){
      var actionIndex = this.env.randomAction();
    }
    else{

      var actionIndex = getMaxAndIndex(Qs).index;
     // console.log(this.env.actionSpace.actions[actionIndex]);
     // console.log(this.agent.model.getWeights()[0].dataSync());
    }  

    this.env.act(actionIndex);
    var nextObservation = this.env.observe();
    var reward = this.env.getReward();
    var nextQs = this.agent.predict(this.agent.targetModel,nextObservation); 
    this.agent.addToMemory({observation: observation, actionIndex: actionIndex, reward: reward, nextObservation: nextObservation});  


      //Qs[actionIndex] = reward + 0.7*getMaxAndIndex(nextQs).max;

    if(document.getElementById("trainCheck").checked === true){
      //this.fitOneTransition(this.agent.model, observation,Qs); 
      this.agent.learn();
    }

    this.agent.steps++;
    
   
    
    this.env.render();

    this.lastPlay = Date.now();
       
                
  }
      
  
  
}



var trainingGround = new TrainingGround(new PredictiveGridWorld(11,11));

function step(){
  trainingGround.step();
  
  if(document.getElementById("loopCheck").checked === true){
          requestAnimationFrame(step);
  }
}
//var gridWorld = new GridWorld(4,4);
















/// helper functions

function getMaxAndIndex(values){
  var max = values[0];
  var index = 0;
  
  for(var i = 1; i<values.length; i++){
    if(values[i]>max){
      max = values[i];
      index = i;
    }
  }
  
  return {max:max, index:index};
}
















/*
class ServoEnv{
  constructor(dofNames){
    this.observationSpace = {states:[], shape: [dofNames.length]};
    this.dofs = {};
    for(var i = 0; i< dofNames.length; i++){
      this.dofs[dofNames[i]] = new DOF(0,180);
      this.observationSpace.states.push(this.dofs
    }
    
    this.actionSpace = [[-1,-1],[-1,0],[-1,1]
                        [0,-1], [0,0], [0,1]
                        [1,-1], [1,0], [1,1]
                       ];
    this.observation = [0,0];
    
    this.stepData = {observation:[0,0],actionIndex:[0,0], prevObservation:[0,0], reward:0, done:false};
  }
  
  step(actionIndexArray){
    for(var i = 0; i< this.dofs.length; i++){
      this
    }
   //this.observation = addArrays(this.observation, this.action)
  }
}


class DOF{
  
  constructor(min,max){
    this.actions = [-1,0,1];
    this.value = 0;
    this.min = min;
    this.max = max;
  }
  
  step(actionIndex){
    this.value += this.actions[actionIndex];
    if(this.value < this.min){this.value = this.min;}
    else if(this.value >this.max){this.value = this.max;}
  }
  
}


var robotOne = new ServoEnv(["x","y"]);
*/