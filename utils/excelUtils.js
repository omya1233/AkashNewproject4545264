

//Above code is same in every orgnisation

//Write the command logic for excel utils class

import xlsx from 'xlsx'


export class ExcelUtils{

    //Where is the excel file present which is called as Filepath
    //Which sheet from the excel need to be accessed
    
    //Static:- This keyword is used to access the properties of an class without creating the object of the class

    //Below used in JS
/**
   * Reads a worksheet from an Excel file and converts rows into JSON objects.
   * @param {string} filepath - Path to the .xlsx file
   * @param {string} sheetname - Worksheet tab name (e.g. 'Login')
   * @returns {Array<Record<string, any>>}
   */


static getexceldata(filepath,sheetname){

    /* 
    readfile--It is used the read the excel file
    it will return the value in workbook format (excel format)

    */
   try{
const wb= xlsx.readFile(filepath)
const sheet= wb.Sheets[sheetname]
const data=xlsx.utils.sheet_to_json(sheet)

return data
}catch (error){
    console.log(error)
}
}
}