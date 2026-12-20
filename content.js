// Section copy for Physical AI at Berkeley.
// For a live link, set url to a complete https:// or mailto: address.
// soon: true marks a public artifact that is not live yet.
const keep=s=>s.replaceAll('UC Berkeley','UC\u00a0Berkeley').replaceAll('Spring 2027','Spring\u00a02027');
function paragraphs(...blocks){return blocks.map(keep).join('\n\n')}

window.sections = [
  {title:'About', dek:keep('A student engineering lab.'), rows:[
    {name:'Mission', text:paragraphs(
      'Physical AI at Berkeley is a student-run organization at UC Berkeley for applied physical AI and robotics. The first cycle is Spring 2027.',
      'Members work on real hardware and write down what the system actually did. The internal standard is a careful lab: reproducible stacks, honest negative results, and demos that survive a second run.'
    )},
    {name:'Lines of work', text:paragraphs(
      '**Client teams.** Scoped problems from robotics companies and foundation-model labs: policy evaluation and red-teaming, Isaac Lab and MuJoCo sim-to-real, teleoperation and demonstration data, and deployment prototypes.',
      '**Frontier builds.** Open problems that need a body: whole-body humanoid loco-manipulation, tactile dexterous manipulation, and long-horizon failure recovery.',
      '**Events.** Closed-door firesides, live hardware nights, and the Berkeley Physical AI Hackathon.',
      '**Joining.** Selective tracks for students, and a path for companies that want a team, hardware for a named build, or recruiting access.'
    )},
    {name:'Who it is for', text:paragraphs(
      'Undergraduate and graduate students in EECS, Mechanical Engineering, and Computer Science who have built systems, not only finished the course. Researchers near BAIR who want applied work on hardware. Founders and research leads in San Francisco and the Bay Area who need a Berkeley team for a scoped hardware problem.',
      'Proximity is not affiliation. This is a student organization. It is not a BAIR lab, and it does not speak for the university.'
    )}
  ]},
  {title:'Research', dek:keep('Where simulation fails.'), rows:[
    {name:'Loco-manipulation', text:paragraphs(
      '**Whole-body humanoid loco-manipulation** is balance, contact, and object interaction as one control problem. A walking controller with a scripted gripper fails when the object moves the body, and the body moves the grasp.',
      'Feet, hands, and the object exchange force while the task stays in progress. Anything we publish will name the robot, the controller stack, and the disturbance it can survive.'
    )},
    {name:'Tactile manipulation', text:paragraphs(
      '**Tactile dexterous manipulation** is for tasks where vision is not enough. Slip, contact timing, and in-hand rearrangement depend on touch.',
      'The target is policies and datasets that take tactile signals as a first input. Public notes will name the sensor, the action rate, and the failure the touch signal was meant to catch.'
    )},
    {name:'Failure recovery', text:paragraphs(
      '**Long-horizon failure recovery** starts from the fact that a task breaks in the middle. The stack is split on purpose. A vision-language model or a world model proposes the recovery. A vision-language-action policy executes it on the robot.',
      'The result that matters is not a clean first attempt. It is whether the system detects the break, replans, and finishes without a person resetting the scene.'
    )},
    {name:'Open releases', soon:true, text:paragraphs(
      'Benchmarks and hardware designs will be released when the measurement is one we can defend: a task definition, a protocol, and a baseline run on hardware we operate.',
      'No release is live yet.'
    )},
    {name:'Publications', soon:true, text:paragraphs(
      'Papers, technical reports, and benchmark notes will be listed here with links when they exist.',
      'Nothing to cite yet.'
    )}
  ]},
  {title:'Events', dek:keep('Firesides and a hackathon.'), rows:[
    {name:'Firesides', soon:true, text:paragraphs(
      'Closed-door conversations with physical AI founders and research leads. The format is a working discussion: what broke, what the data showed, and what they would change in the stack.',
      'Dates and guests are not posted yet.'
    )},
    {name:'Demo nights', soon:true, text:paragraphs(
      'Live hardware, in the room. Systems that move, grasp, fail, and recover. A slide-only slot is not the format.',
      'The first night is not scheduled.'
    )},
    {name:'Hackathon', soon:true, text:paragraphs(
      'The Berkeley Physical AI Hackathon is the flagship. Teams work with real robots. Chatbot projects are out of scope.',
      'Format, the robot pool, and dates are published when the hardware commitment is locked. Registration is not open.'
    )}
  ]},
  {title:'Industry', dek:keep('Robotics client teams.'), rows:[
    {name:'Client teams', text:paragraphs(
      'A company brings a problem narrow enough to finish. A Berkeley team, selected for that stack, owns the evaluation, the engineering, and a written result.',
      'The model is a client-team organization, in the spirit of ML@B and GenAI@Berkeley, built for robotics. It is not a sponsorship banner. We take a team only when the scope can be finished and written up.'
    )},
    {name:'Scopes', text:paragraphs(
      '**Policy evaluation and red-teaming.** Put a learned policy on a real task and report where it fails: distribution shift, contact, latency, unsafe recovery. The deliverable is a written evaluation, not a highlight reel.',
      '**Isaac Lab and MuJoCo.** Build or extend a sim-to-real pipeline: the scene, the randomization, the metric, and the gap that remains on hardware.',
      '**Teleoperation and demonstration data.** A teleop rig and a data path that produces demonstrations a policy can train on, with timing, success labels, and the known holes in the set.',
      '**Deployment prototypes.** A short build aimed at one constraint a partner actually has. Power, cycle time, a sensor they already use, a safety stop.'
    )},
    {name:'How to partner', text:paragraphs(
      '**Sponsored client team.** Fund a defined engagement. The team is selected for the stack that problem needs, and it owes a written result.',
      '**Hardware grant or loan.** Robots, sensors, or compute, against a written plan that names the build.',
      '**Recruiting access.** Meet the people who did the work, at readouts and demo nights. We do not sell a resume packet, and we will not circulate one before a cohort exists.'
    )},
    {name:'Partners', soon:true, text:paragraphs(
      'A logo goes on this site after a signed engagement. There is no partner wall now, and there will not be a placeholder one.'
    )},
    {name:'Partner contact', soon:true, text:paragraphs(
      'Partner inquiries will use the contact address published in the Team section. That address is not live yet. No form is collecting inquiries, and no outside party is authorized to collect them for us.'
    )}
  ]},
  {title:'Team', dek:keep('Names follow the work.'), rows:[
    {name:'Founder', text:paragraphs(
      'Amr Almajnouni is founding the organization for a Spring 2027 launch at UC Berkeley.'
    )},
    {name:'Founding roster', soon:true, text:paragraphs(
      'Roles are listed when the founding group is set. A name is published with the work that person owns.',
      'The roster is not up yet.'
    )},
    {name:'Members', soon:true, text:paragraphs(
      'The first cohort comes through the Spring 2027 application. A headcount will not be posted before that cohort exists.'
    )},
    {name:'Contact', soon:true, text:paragraphs(
      'A public contact address will be posted on this row before applications open. This site does not list one yet.'
    )}
  ]},
  {title:'Apply', dek:keep('The portal is not open.'), rows:[
    {name:'Application', soon:true, text:paragraphs(
      'The Spring 2027 application is not open. When it is, this row will link straight to the portal and will state the deadline and the decision window.',
      'There is no form to fill out now. Do not send materials to a person or a site that is not linked from this page.'
    )},
    {name:'Tracks', text:paragraphs(
      'Three tracks. All of them are selective. We read what you have built, what you measured, and where it failed.',
      '**Engineering and client teams.** Own a subsystem on a deadline: perception, controls, data, firmware, mechanical design, or the integration between them. Isaac Lab, MuJoCo, and learning-based control are stacks this work uses. Evidence that you can work in a real codebase matters more than a complete list of tools.',
      '**Applied research.** A question that has to survive hardware: a benchmark, a method, or a negative result with a number on it.',
      '**Graduate fellows.** Graduate students who advise a build or a client team, and who keep their own thread when it has earned time on the hardware.'
    )},
    {name:'Timeline', text:paragraphs(
      'Spring 2027 is the first cycle. Submission dates, decision dates, and the day teams start are not set. This row will carry them when they are.',
      'There is no early application.'
    )}
  ]}
];
