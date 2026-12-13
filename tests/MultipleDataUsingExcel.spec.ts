import path from 'path'
import{test} from '../fixtures/ErpFixtures'
import { ExcelFileUtil } from '../Utils/ExcelFileUtil'

//read excel file path
let ExcelFileName =path.join(__dirname,"../TestData/StockErrpData.xlsx")
//Declare two variables for sheets
let SupSheet:any
let CusSheet:any
try {
    //read supplier data
    SupSheet = ExcelFileUtil.getExcelData(ExcelFileName,"Suppliers")
    //read Customer data"
    CusSheet = ExcelFileUtil.getExcelData(ExcelFileName,"Customers")
} catch (error) {
    console.log('Unable to Find Excel Path')
}
//console.log(SupSheet)
//console.log(CusSheet)
 test.describe('ERp Module Inventory',()=>{
    //call Supplier module
   for (const add of SupSheet) {
         test(`Validate Supplier Module ${add.supplierName}`,async({supplierpage})=>{
        await supplierpage.addSupplier(
                 add.supplierName,
                 add.Address,
                 add.City,
                 add.Country,
                 add.ContactPerson,
                 add.PhoneNumber,
                 add.Email,
                 add.mobileNumber,
                 add.Notes

             )
          await supplierpage.SupplierTable()


        })
     }
    
    for (const cus of CusSheet) {
        test(`Validate Customer Module ${cus.customerName}`,async({customerpage})=>{
            await customerpage.addCustomer(
                cus.customerName,
                cus.Address,
                cus.City,
                cus.Country,
                cus.ContactPerson,
                cus.PhoneNumber,
                cus.Email,
                cus.mobileNumber,
                cus.Notes
            )
            await customerpage.customerTable()
        
        })
    }
    })
