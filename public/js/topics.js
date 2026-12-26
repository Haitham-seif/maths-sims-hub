/* The main topics on the home page. A simulator can be listed in more than one topic.
   Rule: when a topic reaches 10 simulators, split it into subtopics by adding
   subs:[{id:'statics',name:'Statics',sims:[...]}, ...] to that topic. */
const TOPICS=[
 {id:'algebra',name:'Algebra and graphs',about:'Graphs of functions, moving and stretching them, and a graphing calculator.',sims:['moving-graphs','graphing-calculator']},
 {id:'geometry',name:'Geometry',about:'Transformations of shapes and vectors on a grid.',sims:['transforming-shapes','vectors']},
 {id:'3d-geometry',name:'3D geometry',about:'Points, vectors, lines and planes in space.',sims:['coordinates-in-3d','vectors-in-space','scalar-product','vector-product','line-in-space','plane-in-space','two-planes']},
 {id:'calculus',name:'Calculus',about:'Gradients, areas under curves and volumes of revolution.',sims:['gradient-of-a-curve','area-under-a-curve','volume-of-revolution','graphing-calculator']},
 {id:'statistics',name:'Statistics and probability',about:'Distributions and probability.',sims:['normal-distribution']},
 {id:'mechanics',name:'Mechanics',about:'Statics and dynamics: forces, moments, motion, energy.',sims:[],subs:[
   {id:'statics',name:'Statics',sims:['resultant-of-forces','moment-of-a-force','parallel-forces','rod-equilibrium','couples','vectors']},
   {id:'dynamics',name:'Dynamics',sims:['motion-graphs','lift-motion','simple-pulley','impulse','work-energy','vectors-in-space']}]},
];
