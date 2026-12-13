import  xlsx from 'xlsx'
export class ExcelFileUtil{

    //write method for excel
    public static getExcelData(Filepath:string,sheetName:string)
    {
        try {
            
        //get path of file into WB
        const workbook = xlsx.readFile(Filepath)
         //get sheet from WB
        const Sheet = workbook.Sheets[sheetName]
         //convert sheet data into json format
        const jsonData = xlsx.utils.sheet_to_json(Sheet)
        return jsonData
         } catch (error) {
            console.log(error)
        }
    }
}