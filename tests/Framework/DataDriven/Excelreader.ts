import * as xlsx from "xlsx";//2.imports the xlsx library into your TypeScript file so you can read and process Excel files.
export class ExcelReader //3.Makes the class available to other TypeScript files.
{
 static readExcel (filePath : string, sheetName : string) : any {//4.accepts the Excel file path and sheet name and returns data
    // read data from excel file
    const wb = xlsx.readFile(filePath);//5.Reads the Excel file from the given file path and stores the workbook
    
    // select sheet name
    const sh = wb.Sheets[sheetName]//6.Selects the specified worksheet from the workbook

    // Convert sheet into json
    const jdata = xlsx.utils.sheet_to_json(sh)//7.Converts the selected worksheet data into an array of JSON objects
    return jdata;//8.Sends the converted data back to the calling code.
}
}