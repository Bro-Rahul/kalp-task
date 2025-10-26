import { UserType } from "@/types/users";

// getting the column names
const getColumnsList = (columnsText: string): string[] =>
  columnsText.split(",").map((key) => key.trim());

// helper function setting the unstructured data  
const setData = (i: number, keys: string[], val: unknown, data: Record<string, any>): void => {
  if (i === keys.length - 1) {
    data[keys[i]] = val;
    return;
  }

  // creating the parent obj for the key if not exists 
  if (!data[keys[i]] || typeof data[keys[i]] !== "object") {
    data[keys[i]] = {};
  }

  setData(i + 1, keys, val, data[keys[i]]);
};



export const parseCSVText = (text: string): UserType[] => {
  const data: UserType[] = [];
  const lines = text.split("\n").filter((line) => line.trim() !== "");
  const headerLine = lines.shift()!;
  const columnLabels = getColumnsList(headerLine).splice(3);

  for (const line of lines) {
    const rawData: string[] = line.split(",").map((v) => v.trim());
    const [firstName,lastName,age] = rawData.splice(0,3);


    const rowObj: UserType = {
      name: "",
      age: 0,
      address: {},
      additional_info: {},
    };
    
    rowObj.name = `${firstName} ${lastName}`
    rowObj.age =  parseInt(age,10);


    columnLabels.forEach((col, idx) => {
      // for address fields
      if(col.startsWith("address")){
        setData(0,col.split("."),rawData[idx],rowObj);
      }else{
        // setting the additional data 
        setData(0,col.split("."),rawData[idx],rowObj.additional_info!);
      }
    });

    data.push(rowObj);
  }
  return data;
};