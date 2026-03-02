const rule11Data = [
  {
    contractNo: "XXXX00117",
    contractDate: "2021-11-11",
    productCategoryName: "TWO WHEELER",
    dpd: 35,
    pos: 15000,
    od: 10000,
    flag: "R Contracts",
    correctionMethod: "",
    status: "OPEN",
    failureInfo: {
      failedField: "pos",
      currentValue: 15000,
      expectedCondition: "POS should be 0 when DPD > 0",
      failureReason: "DPD > 0 but POS > 0. Rule requires POS = 0 when DPD > 0.",
      correctionRequired: "Set POS to 0 or resolve DPD first"
    }
  },
  {
    contractNo: "XXXX00120",
    contractDate: "2021-11-15",
    productCategoryName: "CAR LOAN",
    dpd: 45,
    pos: 25000,
    od: 18000,
    flag: "R Contracts",
    correctionMethod: "",
    status: "UNDER REVIEW",
    failureInfo: {
      failedField: "dpd",
      currentValue: 45,
      expectedCondition: "DPD should be 0 for active contracts",
      failureReason: "DPD > 0 indicates payment delay",
      correctionRequired: "Verify payment status and update DPD"
    }
  },
  {
    contractNo: "XXXX00121",
    contractDate: "2021-11-18",
    productCategoryName: "PERSONAL LOAN",
    dpd: 60,
    pos: 35000,
    od: 22000,
    flag: "R Contracts",
    correctionMethod: "",
    status: "PENDING APPROVAL",
    failureInfo: {
      failedField: "od",
      currentValue: 22000,
      expectedCondition: "OD should be within acceptable limits",
      failureReason: "OD amount exceeds threshold",
      correctionRequired: "Review overdraft limit and update OD"
    }
  },
  {
    contractNo: "XXXX00122",
    contractDate: "2021-11-20",
    productCategoryName: "TWO WHEELER",
    dpd: 25,
    pos: 12000,
    od: 8000,
    flag: "R Contracts",
    correctionMethod: "",
    status: "APPROVED",
    failureInfo: {
      failedField: "pos",
      currentValue: 12000,
      expectedCondition: "POS should be 0 when DPD > 0",
      failureReason: "DPD > 0 but POS > 0. Rule requires POS = 0 when DPD > 0.",
      correctionRequired: "Set POS to 0 or resolve DPD first"
    }
  }
];

export default rule11Data;
