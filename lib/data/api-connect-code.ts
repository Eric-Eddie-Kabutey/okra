// Sample data mirroring the provided image
export const authApiConnects = `{
    "status": "success",
    "message": "Auth retrieved successfully",
    "data": {
      "auths": [
        {
          "_id": "xxxxxxxxxxxxxxxxxxxxxxxx",
          "record": "xxxxxxxxxxxxxxxxxxxxxxxx",
          "__v": 0,
          "bank": {
            "colors": {
              "primary": "#094F00",
              "accent": "#DD4F05",
              "button": "#DD4F05",
              "icon": "#D94F00"
            },
            "icon": "https://okra-images.s3.eu-west-3.amazonaws.com/...",
            "logo": "https://okra-images.s3.eu-west-3.amazonaws.com/...",
            "name": "Guaranty Trust Bank",
            "status": "healthy",
            "v2_icon": "... svg data ..."
          }
        }
      ]
    }
  }`;

// balance api code

export const balanceApiConnects = `{
  "status":"success",
  "message":"Balance retrieved successfully",
  "data":{
    "balance": [
      {
        "_id": "xxxxxxxxxxxxxxxx",
        "account": {
          "_id": "xxxxxxxxxxxxxxxx",
          "nuban": "0239719404",
          "bank": {
            "_id": "5d6fe57a4099cc4b210bbeb3",
            "colors": {
              "primary": "#D94F00",
              "accent": "#DD4F05",
              "button": "#DD4F05",
              "icon": "#D94F00"
            },
            "icon": "https://okra-images.s3.eu-west-3.amazonaws.com/Guaranty+Trust+Bank+Logo+Color.svg",
            "logo": "https://okra-images.s3.eu-west-3.amazonaws.com/GT+Bank.svg",
            "name": "Guaranty Trust Bank",
            "v2_icon": ".. svg data ...",
            "v2_logo": ".. svg data ..."
          },
          "name": "SAVINGS ACCOUNT"
        },
        "__v": 0,
        "available_balance": -157686.94,
        "created_at": "2021-09-24T10:12:26.801Z",
        "currency": "NGN",
        "customer": {
          "_id": "xxxxxxxxxxxxxxxx",
          "name": "Ola Peter James"
        },
        "env": "production",
        "last_updated": "2022-02-11T09:14:33.802Z"
};`

// transaction api connect
export const transactionApiCode = `
{
  "status": "success",
  "message": "Transactions retrieved successfully",
  "data": {
    "transaction": [
      {
        "_id": "xxxxxxxxxxxxxxxxxxx",
        "bank": {
          "icon": "https://okra-images.s3.eu-west-3.amazonaws.com/Guaranty+Trust+Bank+Logo+Color.svg",
          "logo": "https://okra-images.s3.eu-west-3.amazonaws.com/GT+Bank.svg",
          "name": "Guaranty Trust Bank",
          "status": "healthy"
        },
        "cleared_date": "2022-01-31T00:00:00.000Z",
        "credit": null,
        "customer": {
          "_id": "xxxxxxxxxxxxxxxxxxx",
          "name": "Ola Peter James",
          "bvn": "xxxxxxxxxxxxxxxxxxx"
        },
        "debit": 383.5,
        "notes": {
          "desc": ""
        },
        "ref": "interest capitalised",
        "trans_date": "2022-02-01T00:06:03.000Z",
        "account": {
          "_id": "xxxxxxxxxxxxxxxxxxx",
          "nuban": "123456789",
          "name": "SAVINGS ACCOUNT",
          "type": null
        },
        "balance": 157605.24,
        "branch": "yenagoa",
        "code": "205",
        "created_at": "2022-02-01T12:31:01.290Z",
};`

// identity api connect
export const identityApiConnect = `
{
    "status": "success",
    "message": "Identity succesfully retrieved",
    "data": {
        "identity": {
            "fullname": "GAVIN BELSON",
            "id": "xxxxxxxxxxxxx",
            "bvn": "12331106253",
            "score": "0",
            "env": "production",
            "created_at": "2019-12-14T13:46:53.415Z",
            "last_updated": "2021-01-26T10:14:56.300Z",
            "aliases": [],
            "customer": {
                "_id": "xxxxxxxxxxxxx",
                "name": "GAVIN BELSON"
            },
            "dob": "1979-09-27",
            "gender": "M",
            "middlename": "MIDDLENAME",
            "firstname": "GAVIN",
            "lastname": "BELSON",
            "phone": [
                "234712345678"
            ],
            "email": [],
            "address": [
                "4 AKANNI BASHORUN,LEKKI  LAGOS"
            ],
            "verified": true,
            "photo_id": [{..photo data..}
            ],
            "status": "failed"
        },
        "customer": "xxxxxxxxxxxxx",
        "account": "xxxxxxxxxxxxx",
        "receipt": {
            "status": true,
            "msg": "Receipt has been successfully created",
            "data": {
                "receipt": {
                    "adjustment": {
                        "receipts": []
                    },
                    "breakdown": {
                        "discount": 0,
                        "billable_products": []
                    },
                    "billingStatus": true,
                    "adjusted": null,
                    "adjusted_receipt": false,
                    "adjusted_type": null,
                    "method": "wallet",
                    "charge": 250,
                    "wallet_balance": 993329.25,
                    "addons": [],
};`

// income api connect
export const incomeApiConnect = `
{
        "_id": "5f80d43c74bsfde5854f64dd",
        "customer": {
            "_id": "5f6f80fbbfd432187edfbc42",
            "name": "GAVIN BELSON"
        },
        "__v": 0,
        "confidence": "100.0%",
        "created_at": "2020-10-09T21:21:00.702Z",
        "env": "production",
        "last_updated": "2021-01-12T19:18:12.566Z",
        "last_year_income": 551955.55,
        "max_number_of_overlapping_income_streams": 2,
        "number_of_income_streams": 2,
        "projected_yearly_income": 5151447.24,
        "record": [
            {
                "_id": "5fd282be7cd29619734e6a71",
                "billable_products": [
                    "auth",
                    "balance",
                    "identity",
                    "income",
                    "periodic-transactions"
                ],
                "bank": {
                    "_id": "5f63f473d550180010a14bf1",
                    "colors": {
                        "accent": "#BAD306",
                        "bg": "",
                        "button": "#3C4548",
                        "primary": "#3C4548"
                    },
                    "name": "Diamond Bank",
                    "v2_icon": ".. svg data ...",
                    "v2_logo": ".. svg data ...",
};`

// payments api connect
export const paymentsApiConnect = `
{
    "status": "success",
    "message": "Payment succesfully initiated!",
    "data": {
        "payment": {
            "record": "xxxxxxxxxxxxxxx",
            "amount": 10000,
            "bank_response": null,
            "created_at": "2020-11-30T01:26:33.526Z",
            "credit_account": "Okra Wallet",
            "currency": "NGN",
            "customer": "xxxxxxxxxxxxxxx",
            "debit_account": "xxxxxxxxxxxxxxx",
            "email": null,
            "env": "production",
            "error": null,
            "last_updated": "2020-11-30T01:26:33.526Z",
            "link": null,
            "meta": null,
            "owner": "xxxxxxxxxxxxxxx",
            "ref": "nMo4RhqE7ymBlYQ",
            "schedule": null,
            "source": "api",
            "status": "initialize",
            "id": "xxxxxxxxxxxxxxx"
        },
        "okra_wallet": {
            "amount": 1000,
            "currency": "NGN",
            "last_updated": "2020-11-26T15:52:25.108Z",
            "id": "xxxxxxxxxxxxxxx"
        },
        "callback_url": "https://api.okra.ng/v2/callback?record=xxxxxxxxxxxxxxxxx&method=PAYMENT",
        "customer": {
            "name": "GAVIN BELSON",
            "id": "xxxxxxxxxxxxxxx",
};`