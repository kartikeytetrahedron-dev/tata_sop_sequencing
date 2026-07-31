export type Step = {
  id: string;
  title: string;
  order: number;
    image: any;
};

/* ===================== IMAGE MAP ===================== */

const FRONT_IMAGES = [
  require("../../assets/images/front/FrontUBolt1.png"),
  require("../../assets/images/front/FrontUBolt2.png"),
  require("../../assets/images/front/FrontUBolt3.png"),
  require("../../assets/images/front/FrontUBolt4.png"),
  require("../../assets/images/front/FrontUBolt5.png"),
  require("../../assets/images/front/FrontUBolt6.png"),
  require("../../assets/images/front/FrontUBolt7.png"),
  require("../../assets/images/front/FrontUBolt8.png"),
  require("../../assets/images/front/FrontUBolt9.png"),
  require("../../assets/images/front/FrontUBolt10.png"),
];

const REAR_IMAGES = [
  require("../../assets/images/rear/RearUBolt1.png"),
  require("../../assets/images/rear/RearUBolt2.png"),
  require("../../assets/images/rear/RearUBolt3.png"),
  require("../../assets/images/rear/RearUBolt4.png"),
  require("../../assets/images/rear/RearUBolt5.png"),
  require("../../assets/images/rear/RearUBolt6.png"),
  require("../../assets/images/rear/RearUBolt7.png"),
  require("../../assets/images/rear/RearUBolt8.png"),
];

/* ===================== FRONT SOP ===================== */

export const FRONT_SOP: Step[] = [
  {
    id: "f1",
    title: "Use PPE, scan VC & MAT number",
    order: 0,
    image: FRONT_IMAGES[0],
  },
  {
    id: "f2",
    title: "Move DC machine to Front-Front U bolt & engage",
    order: 1,
    image: FRONT_IMAGES[1],
  },
  {
    id: "f3",
    title: "Adjust guide plate & start 1st cycle",
    order: 2,
    image: FRONT_IMAGES[2],
  },
  {
    id: "f4",
    title: "Check torque 100 Nm & disengage",
    order: 3,
    image: FRONT_IMAGES[3],
  },
  {
    id: "f5",
    title: "Move to Front-Rear U bolt & complete 2nd cycle",
    order: 4,
    image: FRONT_IMAGES[4],
  },
  {
    id: "f6",
    title: "Start 3rd cycle (270 Nm)",
    order: 5,
    image: FRONT_IMAGES[5],
  },
  {
    id: "f7",
    title: "Move to Front-Front U bolt & start 4th cycle",
    order: 6,
    image: FRONT_IMAGES[6],
  },
  {
    id: "f8",
    title: "Check torque 270 Nm & complete cycle",
    order: 7,
    image: FRONT_IMAGES[7],
  },
  {
    id: "f9",
    title: "Mark confirmation & stamp history card",
    order: 8,
    image: FRONT_IMAGES[8],
  },
];

/* ===================== REAR SOP ===================== */

export const REAR_SOP: Step[] = [
  {
    id: "r1",
    title: "Use PPE before starting",
    order: 0,
    image: REAR_IMAGES[0],
  },
  {
    id: "r2",
    title: "Move DC machine to Rear-Front U bolt",
    order: 1,
    image: REAR_IMAGES[1],
  },
  {
    id: "r3",
    title: "Adjust guide plate (Kaizen) & start 1st cycle",
    order: 2,
    image: REAR_IMAGES[2],
  },
  {
    id: "r4",
    title: "Check torque 100 Nm & disengage",
    order: 3,
    image: REAR_IMAGES[3],
  },
  {
    id: "r5",
    title: "Move to Rear-Rear U bolt & complete 2nd cycle",
    order: 4,
    image: REAR_IMAGES[4],
  },
  {
    id: "r6",
    title: "Start 3rd cycle (270 Nm)",
    order: 5,
    image: REAR_IMAGES[5],
  },
  {
    id: "r7",
    title: "Start 4th cycle",
    order: 6,
    image: REAR_IMAGES[6],
  },
  {
    id: "r8",
    title: "Check torque 270 Nm & complete",
    order: 7,
    image: REAR_IMAGES[7],
  },
  {
    id: "r9",
    title: "Mark confirmation & stamp history card",
    order: 8,
    image: REAR_IMAGES[8],
  },
];