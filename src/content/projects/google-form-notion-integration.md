---
title: "Google Form × Notion Integration"
description: "A Google Apps Script integration that transfers form submissions from Google Sheets into a structured Notion database."
date: 2023-11-27
category: "API Integration"
technologies:
  - JavaScript
  - Google Apps Script
  - Google Sheets
  - Notion API
featured: true
---

## Overview

This project automates the transfer of Google Form submissions into a Notion database. It was adapted from an internal Performance Improvement Plan (PIP) request workflow developed in collaboration with the Human Resources function.

The goal was to make submitted requests available in the team's Notion workspace without requiring manual re-entry.

## Workflow

```mermaid
flowchart LR
  A[Google Form submission] --> B[Google Sheets response row]
  B --> C[Google Apps Script]
  C -->|Notion API request| D[Notion database]
  D --> E[Request available for team workflow]
```

## Implementation

1. Google Forms captures a submission and stores the response in its linked Google Spreadsheet.
2. Google Apps Script reads the latest response row and maps its fields into the destination database properties.
3. The script constructs a Notion API page payload, including the relevant properties and structured content.
4. The payload is sent to the Notion API to create a database entry.

The integration uses `SpreadsheetApp` to access form responses and `UrlFetchApp` to call the Notion API.

## Script

- This part shows the complete scripts used in this project
    
    ```jsx
    function createNotionPage() {
    	var NOTION_API_KEY = "YOUR OWN NOTION API KEY"
      var url = 'https://api.notion.com/v1/pages';
      var headers = {
        'Authorization': 'Bearer ' + NOTION_API_KEY,
        'Content-Type': 'application/json',
        'Notion-Version': '2022-06-28',
      };
    
      // Specify the dynamic DATABASE_ID
      var dynamicDatabaseID = "YOUR NOTION DATABASE ID";
    
      // Load JSON data with the dynamic DATABASE_ID
      var jsonData = getValue(dynamicDatabaseID);
    
      // Make API request
      var options = {
        'method': 'post',
        'headers': headers,
        'payload': JSON.stringify(jsonData),
      };
    
      var response = UrlFetchApp.fetch(url, options);
    
      // Log response details
      Logger.log('Status Code: ' + response.getResponseCode());
      Logger.log('Response: ' + response.getContentText());
    }
    
    function getValue(dynamicDatabaseID) {
      // Gets the first sheet of the spreadsheet.
      const ss = SpreadsheetApp.getActiveSpreadsheet();
    
      // Gets Sheet1 by its name.
      const sheet = ss.getSheetByName('Form Responses 1');
    
      // Finds the last row with data in column B.
      const lastRow = sheet.getLastRow();
    
      // Gets the range B:M for the last row.
      const range = sheet.getRange('B' + lastRow + ':M' + lastRow);
    
      // Gets the values of the cells in the range and logs them to the console.
      const values = range.getValues();
    
      // Assigns values to variables.
      const emailAddress = values[0][0];
      const employeeName = values[0][1];
      const titleOfEmployee = values[0][2];
      const managerName = values[0][3];
      const titleOfManager = values[0][4];
      const functionValue = values[0][5];
      const rolesExpectations = values[0][6];
      const areasOfConcern = values[0][7];
      const performanceImprovementTarget = values[0][8];
      const followUpSchedule = values[0][9];
      const pipStartDate = Utilities.formatDate(new Date(values[0][10]), 'GMT+7', 'yyyy-MM-dd');
      const pipEndDate = Utilities.formatDate(new Date(values[0][11]), 'GMT+7', 'yyyy-MM-dd');
    
      const iconEmoji = getEmojiForFunction(functionValue);
      const jsonData = createJsonFromValues(dynamicDatabaseID, iconEmoji, emailAddress, employeeName, titleOfEmployee, managerName, titleOfManager, functionValue, rolesExpectations, areasOfConcern, performanceImprovementTarget, followUpSchedule, pipStartDate, pipEndDate);
      return jsonData
    }
    
    function getEmojiForFunction(functionValue) {
      switch (functionValue) {
        case 'Marketing':
          return '🎭'; // Replace with your recommended emoji for Marketing
        case 'Engineering':
          return '🔧'; // Replace with your recommended emoji for Engineering
        case 'Human Resources':
          return '👥'; // Replace with your recommended emoji for Human Resources
        case 'Product Technology':
          return '💻'; // Replace with your recommended emoji for Product Technology
        default:
          return '🔵'; // Default emoji if functionValue doesn't match any case
      }
    }
    
    function createJsonFromValues(dynamicDatabaseID, iconEmoji, emailAddress, employeeName, titleOfEmployee, managerName, titleOfManager, functionValue, rolesExpectations, areasOfConcern, performanceImprovementTarget, followUpSchedule, pipStartDate, pipEndDate) {
      const jsonData = {
        "parent": {
          "database_id": dynamicDatabaseID
        },
        "icon": {
          "emoji": iconEmoji
        },
        "cover": {
          "external": {
            "url": "https://upload.wikimedia.org/wikipedia/commons/6/62/Tuscankale.jpg"
          }
        },
        "properties": {
          "Employee Name": {
            "title": [{
              "text": {
                "content": employeeName
              }
            }]
          },
          "Title of Employee": {
            "rich_text": [{
              "text": {
                "content": titleOfEmployee
              }
            }]
          },
          "Manager Name": {
            "rich_text": [{
              "text": {
                "content": managerName
              }
            }]
          },
          "Title of Manager": {
            "rich_text": [{
              "text": {
                "content": titleOfManager
              }
            }]
          },
          "Function": {
            "select": {
              "name": functionValue
            }
          },
          "Email": {
            "email": emailAddress
          },
          "Date Start": {
            "date": {
              "start": pipStartDate
            }
          },
          "Date End": {
            "date": {
              "start": pipEndDate
            }
          },
          "Date Duration": {
            "date": {
              "start": pipStartDate,
              "end": pipEndDate
            }
          }
        },
        "children": [
          {
            "object": "block",
            "type": "heading_2",
            "heading_2": {
              "rich_text": [{
                "type": "text",
                "text": {
                  "content": "Lacinato kale"
                }
              }]
            }
          },
          {
            "object": "block",
            "type": "paragraph",
            "paragraph": {
              "rich_text": [{
                "type": "text",
                "text": {
                  "content": "Lacinato kale is a variety of kale with a long tradition in Italian cuisine, especially that of Tuscany. It is also known as Tuscan kale, Italian kale, dinosaur kale, kale, flat back kale, palm tree kale, or black Tuscan palm."
                }
              }]
            }
          },
          {
            "object": "block",
            "type": "column_list",
            "column_list": {
              "children": [{
                  "object": "block",
                  "type": "column",
                  "column": {
                    "children": [{
                      "object": "block",
                      "type": "heading_1",
                      "heading_1": {
                        "rich_text": [{
                          "type": "text",
                          "text": {
                            "content": "ROLES EXPECTATIONS"
                          }
                        }]
                      }
                    }, {
                      "object": "block",
                      "type": "paragraph",
                      "paragraph": {
                        "rich_text": [{
                          "type": "text",
                          "text": {
                            "content": rolesExpectations
                          }
                        }]
                      }
                    }]
                  }
                },
                {
                  "object": "block",
                  "type": "column",
                  "column": {
                    "children": [{
                      "object": "block",
                      "type": "heading_1",
                      "heading_1": {
                        "rich_text": [{
                          "type": "text",
                          "text": {
                            "content": "AREAS OF CONCERN"
                          }
                        }]
                      }
                    }, {
                      "object": "block",
                      "type": "paragraph",
                      "paragraph": {
                        "rich_text": [{
                          "type": "text",
                          "text": {
                            "content": areasOfConcern
                          }
                        }]
                      }
                    }]
                  }
                }
              ]
            }
          },
          {
            "object": "block",
            "type": "column_list",
            "column_list": {
              "children": [{
                  "object": "block",
                  "type": "column",
                  "column": {
                    "children": [{
                      "object": "block",
                      "type": "heading_1",
                      "heading_1": {
                        "rich_text": [{
                          "type": "text",
                          "text": {
                            "content": "PERFORMANCE IMPROVEMENT TARGET"
                          }
                        }]
                      }
                    }, {
                      "object": "block",
                      "type": "paragraph",
                      "paragraph": {
                        "rich_text": [{
                          "type": "text",
                          "text": {
                            "content": performanceImprovementTarget
                          }
                        }]
                      }
                    }]
                  }
                },
                {
                  "object": "block",
                  "type": "column",
                  "column": {
                    "children": [{
                      "object": "block",
                      "type": "heading_1",
                      "heading_1": {
                        "rich_text": [{
                          "type": "text",
                          "text": {
                            "content": "FOLLOW-UP SCHEDULE"
                          }
                        }]
                      }
                    }, {
                      "object": "block",
                      "type": "paragraph",
                      "paragraph": {
                        "rich_text": [{
                          "type": "text",
                          "text": {
                            "content": followUpSchedule
                          }
                        }]
                      }
                    }]
                  }
                }
              ]
            }
          },
          {
            "object": "block",
            "type": "column_list",
            "column_list": {
              "children": [{
                  "object": "block",
                  "type": "column",
                  "column": {
                    "children": [{
                      "object": "block",
                      "type": "heading_1",
                      "heading_1": {
                        "rich_text": [{
                          "type": "text",
                          "text": {
                            "content": "ACHIEVEMENT OF PERFORMANCE TARGET"
                          }
                        }],
                        "color": "blue_background"
                      }
                    }, {
                      "object": "block",
                      "type": "paragraph",
                      "paragraph": {
                        "rich_text": [{
                          "type": "text",
                          "text": {
                            "content": ""
                          }
                        }]
                      }
                    }]
                  }
                },
                {
                  "object": "block",
                  "type": "column",
                  "column": {
                    "children": [{
                      "object": "block",
                      "type": "heading_1",
                      "heading_1": {
                        "rich_text": [{
                          "type": "text",
                          "text": {
                            "content": "BEHAVIORAL IMPROVEMENT STATUS"
                          }
                        }],
                        "color": "blue_background"
                      }
                    }, {
                      "object": "block",
                      "type": "paragraph",
                      "paragraph": {
                        "rich_text": [{
                          "type": "text",
                          "text": {
                            "content": ""
                          }
                        }]
                      }
                    }]
                  }
                }
              ]
            }
          }
        ]
      };
    
      return jsonData
    }
    ```

## Design considerations

- **Field mapping:** Form response fields must align with the destination Notion database schema.
- **Date handling:** Date values are formatted consistently before being sent to Notion.
- **Configuration:** The Notion integration secret and destination database identifier are stored as configuration values and are not included in this public case study.
- **Operational trigger:** The script can be connected to an appropriate Apps Script trigger to process submissions.

## Outcome

The workflow connects form intake with the team's request-management workspace, reducing manual copying and helping the receiving team manage submissions in one place.
The result of this project can be access down below:
- The Google Form
    
    The place where the request being submitted:
    
    [Request Form](https://forms.gle/CY1JyS4j9tngw5tC9)
    
- The Notion page
    
    The request that successfully being submitted from the Google Form above will appear in the Notion page below:
    
    [Requested Item](https://app.notion.com/p/276181422e5c81e4afecf44751c0fa9a?pvs=21)

## Source

- [Notion API — Create a page](https://developers.notion.com/reference/post-page)
- [Google Apps Script documentation](https://developers.google.com/apps-script)
- [Notion project notes](https://www.notion.so/276181422e5c81b6bbdfc99d70871d40)
