/** दान सेवा: amounts in rupees. A group with one `amount` and no options shows the amount beside its name. */
export type SevaGroup = {
  name: string;
  amount?: number;
  options?: { label: string; amount: number }[];
};

export const sevaGroups: SevaGroup[] = [
  {
    name: "पारायण सेवा",
    options: [
      { label: "एक बार", amount: 1100 },
      { label: "तीन दिन", amount: 3100 },
      { label: "सभी दिन", amount: 5100 },
    ],
  },
  {
    name: "संत रसोई",
    options: [
      { label: "एक बार", amount: 2100 },
      { label: "पूरे एक दिन", amount: 11000 },
    ],
  },
  {
    name: "संत वस्त्र",
    options: [
      { label: "एक संत", amount: 2100 },
      { label: "तीन संत", amount: 5100 },
      { label: "सभी संत", amount: 11000 },
    ],
  },
  { name: "नंदोत्सव", amount: 51000 },
  {
    name: "अन्नकूट सेवा",
    options: [
      { label: "संपूर्ण", amount: 21000 },
      { label: "मिठाई", amount: 11000 },
      { label: "नमकीन", amount: 5100 },
    ],
  },
  {
    name: "हरिभक्त भोजन",
    options: [
      { label: "नाश्ता", amount: 11000 },
      { label: "दोपहर का भोजन", amount: 21000 },
      { label: "पूरा दिन", amount: 51000 },
    ],
  },
];
