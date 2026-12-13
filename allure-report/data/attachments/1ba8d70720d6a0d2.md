# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultipleDataUsingjson.spec.ts >> using json file data
- Location: tests\MultipleDataUsingjson.spec.ts:6:1

# Error details

```
Error: Playwright Test did not expect test() to be called here.
Most common reasons include:
- You are calling test() in a configuration file.
- You are calling test() in a file that is imported by the configuration file.
- You have two different versions of @playwright/test. This usually happens
  when one of the dependencies in your package.json depends on @playwright/test.
- You are calling test() from an async test.describe() block. Only sync ones are supported.
```

# Test source

```ts
  1  | import{test} from '../fixtures/ErpFixtures'
  2  | import { Supplierpage } from '../Pages/Supplierpage'
  3  | import testData from '../TestData/ErpData.json'
  4  | //console.log(testData.Suppliers)
  5  | //console.log(testData.Customers)
  6  | test('using json file data',()=>{
  7  |     for (const sup of testData.Suppliers) {
> 8  |     test(`Validate Supplier Model${sup.SupplierName}`,async({supplierpage})=>{
     |     ^ Error: Playwright Test did not expect test() to be called here.
  9  |         await supplierpage.addSupplier(
  10 |             sup.SupplierName,
  11 |             sup.Address,
  12 |             sup.city,
  13 |             sup.Country,
  14 |             sup.cperson,
  15 |             sup.Pnumber,
  16 |             sup.Email,
  17 |             sup.mnumber,
  18 |             sup.Notes
  19 | 
  20 |             )
  21 |             await supplierpage.SupplierTable()
  22 |     })
  23 | }
  24 |  for (const cus of testData.Customers) {
  25 |         test(`Validate Customer ${cus.customerName}`,async({customerpage})=>{
  26 |             await customerpage.addCustomer(
  27 |                 cus.customerName,
  28 |                 cus.Address,
  29 |                 cus.city,
  30 |                 cus.Country,
  31 |                 cus.cperson,
  32 |                 cus.Pnumber,
  33 |                 cus.Email,
  34 |                 cus.mnumber,
  35 |                 cus.Notes
  36 |             )
  37 |             await customerpage.customerTable()
  38 | 
  39 |         })
  40 |     }
  41 | })
  42 | 
```