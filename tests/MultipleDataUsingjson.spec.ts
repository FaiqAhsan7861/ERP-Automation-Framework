import{test} from '../fixtures/ErpFixtures'
import testData from '../TestData/ErpData.json'
//console.log(testData.Suppliers)
//console.log(testData.Customers)
test.describe('using json file data',()=>{
    for (const sup of testData.Suppliers) {
    test(`Validate Supplier Model${sup.SupplierName}`,async({supplierpage})=>{
        await supplierpage.addSupplier(
            sup.SupplierName,
            sup.Address,
            sup.city,
            sup.Country,
            sup.cperson,
            sup.Pnumber,
            sup.Email,
            sup.mnumber,
            sup.Notes

            )
            await supplierpage.SupplierTable()
    })
}
 for (const cus of testData.Customers) {
        test(`Validate Customer ${cus.customerName}`,async({customerpage})=>{
            await customerpage.addCustomer(
                cus.customerName,
                cus.Address,
                cus.city,
                cus.Country,
                cus.cperson,
                cus.Pnumber,
                cus.Email,
                cus.mnumber,
                cus.Notes
            )
            await customerpage.customerTable()

        })
    }
})
