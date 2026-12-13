import{test}from'../fixtures/ErpFixtures'
test.describe('Erp Module Inventory',()=>{
    //test supplier module
test('Validate Supplier',async({supplierpage})=>{
    await supplierpage.addSupplier(
        'FaiqAhsan',
        'Dharagiri',
        'Basavakalyan',
        'India',
        '2333333333334',
        '3234324344',
        'ahsan@gmail.com',
        '323332',
        'I am Supplier'
    )
    await supplierpage.SupplierTable()
})
test('Validate Customer',async({customerpage})=>{
    await customerpage.addCustomer(
         'CustomerNew',
            'Hyd',
            'SrNagar',
            'India',
            'Qedge',
            '86754323',
            'test@gmail.com',
            '78675665',
            'New Customer'
        )
         await customerpage.customerTable()
})
})