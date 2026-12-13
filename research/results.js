globalThis.results = {
  "version": "0.1.0",
  "runtime": "v24.24.0",
  "cpu": "AMD EPYC 7763 64-Core Processor",
  "samples": 1500,
  "conversations": 420,
  "methods": {
    "regex": {
      "tp": 360,
      "fp": 180,
      "fn": 720,
      "precision": 0.6667,
      "recall": 0.3333,
      "f1": 0.4444,
      "by": {
        "Name": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Age": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Location": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "School": {
          "tp": 0,
          "fp": 0,
          "fn": 120,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Employer": {
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Occupation": {
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Email": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "Phone": {
          "tp": 60,
          "fp": 120,
          "fn": 0,
          "precision": 0.3333,
          "recall": 1,
          "f1": 0.5
        },
        "Address": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Birthday": {
          "tp": 0,
          "fp": 0,
          "fn": 120,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "IP": {
          "tp": 60,
          "fp": 60,
          "fn": 0,
          "precision": 0.5,
          "recall": 1,
          "f1": 0.6667
        },
        "ID": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Passport": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Account": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Card": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "IBAN": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "Credential": {
          "tp": 60,
          "fp": 0,
          "fn": 60,
          "precision": 1,
          "recall": 0.5,
          "f1": 0.6667
        }
      },
      "latency": {
        "all": {
          "mean": 0.0684,
          "median": 0.0103,
          "p95": 0.1668
        },
        "short": {
          "mean": 0.0505,
          "median": 0.0048,
          "p95": 0.0148
        },
        "medium": {
          "mean": 0.0271,
          "median": 0.0096,
          "p95": 0.0344
        },
        "long": {
          "mean": 0.1277,
          "median": 0.0506,
          "p95": 0.3636
        }
      },
      "falseWarningRate": 0.4286,
      "warnings": 540,
      "errors": [
        "fn · My name is ",
        "fn · I am ",
        "fn · My birthday is ",
        "fn · My home address is ",
        "fn · I study at ",
        "fn · I live in ",
        "fn · My password is ",
        "fn · Student ID: ",
        "fn · My account number is ",
        "fn · Passport number: ",
        "fn · I go to ",
        "fn · My birthdy is ",
        "fp · Order number #",
        "fp · Version #.#.#.#",
        "fp · Build reference #"
      ]
    },
    "validated": {
      "tp": 360,
      "fp": 120,
      "fn": 720,
      "precision": 0.75,
      "recall": 0.3333,
      "f1": 0.4615,
      "by": {
        "Name": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Age": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Location": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "School": {
          "tp": 0,
          "fp": 0,
          "fn": 120,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Employer": {
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Occupation": {
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Email": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "Phone": {
          "tp": 60,
          "fp": 120,
          "fn": 0,
          "precision": 0.3333,
          "recall": 1,
          "f1": 0.5
        },
        "Address": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Birthday": {
          "tp": 0,
          "fp": 0,
          "fn": 120,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "IP": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "ID": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Passport": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Account": {
          "tp": 0,
          "fp": 0,
          "fn": 60,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Card": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "IBAN": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "Credential": {
          "tp": 60,
          "fp": 0,
          "fn": 60,
          "precision": 1,
          "recall": 0.5,
          "f1": 0.6667
        }
      },
      "latency": {
        "all": {
          "mean": 0.0651,
          "median": 0.0127,
          "p95": 0.1397
        },
        "short": {
          "mean": 0.0124,
          "median": 0.0044,
          "p95": 0.0186
        },
        "medium": {
          "mean": 0.031,
          "median": 0.0097,
          "p95": 0.0526
        },
        "long": {
          "mean": 0.152,
          "median": 0.0494,
          "p95": 0.3971
        }
      },
      "falseWarningRate": 0.2857,
      "warnings": 480,
      "errors": [
        "fn · My name is ",
        "fn · I am ",
        "fn · My birthday is ",
        "fn · My home address is ",
        "fn · I study at ",
        "fn · I live in ",
        "fn · My password is ",
        "fn · Student ID: ",
        "fn · My account number is ",
        "fn · Passport number: ",
        "fn · I go to ",
        "fn · My birthdy is ",
        "fp · Order number #",
        "fp · Build reference #"
      ]
    },
    "context": {
      "tp": 960,
      "fp": 120,
      "fn": 120,
      "precision": 0.8889,
      "recall": 0.8889,
      "f1": 0.8889,
      "by": {
        "Name": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "Age": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "Location": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "School": {
          "tp": 60,
          "fp": 60,
          "fn": 60,
          "precision": 0.5,
          "recall": 0.5,
          "f1": 0.5
        },
        "Employer": {
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Occupation": {
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "precision": 0,
          "recall": 0,
          "f1": 0
        },
        "Email": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "Phone": {
          "tp": 60,
          "fp": 60,
          "fn": 0,
          "precision": 0.5,
          "recall": 1,
          "f1": 0.6667
        },
        "Address": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "Birthday": {
          "tp": 60,
          "fp": 0,
          "fn": 60,
          "precision": 1,
          "recall": 0.5,
          "f1": 0.6667
        },
        "IP": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "ID": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "Passport": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "Account": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "Card": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "IBAN": {
          "tp": 60,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        },
        "Credential": {
          "tp": 120,
          "fp": 0,
          "fn": 0,
          "precision": 1,
          "recall": 1,
          "f1": 1
        }
      },
      "latency": {
        "all": {
          "mean": 0.105,
          "median": 0.0255,
          "p95": 0.2047
        },
        "short": {
          "mean": 0.0316,
          "median": 0.0113,
          "p95": 0.0338
        },
        "medium": {
          "mean": 0.0452,
          "median": 0.0206,
          "p95": 0.0753
        },
        "long": {
          "mean": 0.2383,
          "median": 0.0928,
          "p95": 0.6319
        }
      },
      "falseWarningRate": 0.2857,
      "warnings": 1080,
      "errors": [
        "fn · I go to ",
        "fn · My birthdy is ",
        "fp · Build reference #",
        "fp · My school is hosting a festival #"
      ]
    }
  },
  "independent": {
    "tp": 0,
    "fp": 0,
    "fn": 180,
    "precision": 0,
    "recall": 0,
    "f1": 0,
    "falseWarningRate": 0,
    "alerts": 0,
    "latency": {
      "mean": 0.1585,
      "median": 0.0528,
      "p95": 0.2464
    }
  },
  "linked": {
    "tp": 120,
    "fp": 60,
    "fn": 60,
    "precision": 0.6667,
    "recall": 0.6667,
    "f1": 0.6667,
    "falseWarningRate": 0.25,
    "alerts": 180,
    "latency": {
      "mean": 0.2596,
      "median": 0.059,
      "p95": 0.4255
    }
  },
  "peakProcessKiB": 63780
}