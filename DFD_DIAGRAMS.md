# ClassFinder - Data Flow Diagrams (DFD)

**പ്രോജക്റ്റ്:** ClassFinder - College Class & Exam Seat Finder  
**സിസ്റ്റം:** Client-side React App (localStorage പിന്തുണയോടെ)

---

## Context Diagram (Level 0)

സമഗ്ര സിസ്റ്റത്തിന്റെ ഏകചിത്രം - External Entities ഉം മെയിൻ സിസ്റ്റവുമായുള്ള ബന്ധം.

```
                    ┌─────────────────┐
                    │  Student/Faculty│
                    │   (User)        │
                    └────────┬────────┘
                             │
         Class Search ───────┤
         Exam Search ────────┤
         Events View ────────┤
                             │
                    ┌────────▼────────┐         ┌───────────────────┐
                    │                 │◄────────│   Browser         │
                    │  ClassFinder    │  Store  │   localStorage    │
                    │  System         │  Read  │   (Data Store)    │
                    │                 │────────►                   │
                    └────────┬────────┘         └───────────────────┘
                             │
                    ┌────────▼────────┐
                    │     Admin      │
                    │  (Admin User)  │
                    └────────┬────────┘
                             │
         Login ──────────────┤
         Manage Depts ───────┤
         Manage Locations ───┤
         Import Exam PDF ────┤
         Generate Seating ───┤
```

---

## Level 1 DFD

മെയിൻ പ്രക്രിയകൾ എല്ലാം വ്യക്തമായി കാണിക്കുന്നു.

### സംജ്ഞകൾ (Notation)
- **Rectangle** = Process
- **Parallel lines** = Data Store
- **Arrow** = Data Flow

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                          ClassFinder - Level 1 DFD                                       │
└─────────────────────────────────────────────────────────────────────────────────────────┘

External: [Student]                                    External: [Admin]

  Dept, Class, Year ─────► ┌──────────────────┐
                           │ P1: Class Search │
                           │ (DepartmentForm) │───► Room Result
                           └────────┬─────────┘
                                    │
                                    │ read
                                    ▼
                           ┌────────────────┐     ┌─────────────────────┐
                           │ D2: Class      │◄───►│ D1: Departments     │
                           │    Locations   │     └─────────────────────┘
                           └────────────────┘

  Reg/Room No ───────────► ┌──────────────────┐
                           │ P2: Exam Seat    │
                           │    Search        │───► Seat/Room Result
                           └────────┬─────────┘
                                    │
                                    │ read
                                    ▼
                           ┌────────────────┐     ┌─────────────────────┐
                           │ D6: Seating    │     │ D5: Exam Data       │
                           │    Batches     │     └─────────────────────┘
                           └────────────────┘

                           ┌──────────────────┐
                           │ P3: View Events  │◄─── read from D4
                           └────────┬─────────┘
                                    │
                                    ▼
                           ┌────────────────┐
                           │ D4: Events      │
                           └────────────────┘

  Email, Password ────────► ┌──────────────────┐
                           │ P4: Admin Auth   │───► Session Status
                           └────────┬─────────┘
                                    │
                                    │ write/read
                                    ▼
                           ┌────────────────┐
                           │ D7: Admin       │
                           │    Session     │
                           └────────────────┘

  Dept CRUD ──────────────► ┌──────────────────┐
                           │ P5: Manage       │
                           │    Departments   │───► Updated D1
                           └────────┬─────────┘
                                    │
                                    ▼
                           ┌────────────────┐
                           │ D1: Departments │
                           └────────────────┘

  Location CRUD ──────────► ┌──────────────────┐
                           │ P6: Manage Class │
                           │    Locations     │───► Updated D2
                           └────────┬─────────┘
                                    │
                                    ▼
                           ┌────────────────┐
                           │ D2: Class       │
                           │    Locations   │
                           └────────────────┘

  Code CRUD ──────────────► ┌──────────────────┐
                           │ P7: Manage Dept  │
                           │    Codes         │───► Updated D3
                           └────────┬─────────┘
                                    │
                                    ▼
                           ┌────────────────┐
                           │ D3: Dept Codes  │
                           └────────────────┘

  Event CRUD ─────────────► ┌──────────────────┐
                           │ P8: Manage       │
                           │    Events        │───► Updated D4
                           └────────┬─────────┘
                                    │
                                    ▼
                           ┌────────────────┐
                           │ D4: Events      │
                           └────────────────┘

  PDF/CSV/JSON ──────────► ┌──────────────────┐
                           │ P9: Import Exam  │───► Parsed Data to D5
                           │    Data          │
                           └────────┬─────────┘
                                    │
                                    ▼
                           ┌────────────────┐
                           │ D5: Exam Data   │
                           └────────────────┘

  Exam Data ─────────────► ┌──────────────────┐
                           │ P10: Generate    │───► PDF Export
                           │     Seating      │
                           └────────┬─────────┘
                                    │
                                    ▼
                           ┌────────────────┐     ┌────────────────┐
                           │ D6: Seating    │     │ D5: Exam Data  │
                           │    Batches     │     └────────────────┘
                           └────────────────┘

Data Stores (localStorage keys):
  D1 = departments
  D2 = classFinder_classLocations
  D3 = classFinder_deptCodes, classFinder_deptExtraction
  D4 = classFinder_events
  D5 = adminComp_examData
  D6 = seating_batches, exam_details
  D7 = adminSession
```

---

## Level 2 DFD

Level 1 ൽ ഉള്ള ഓരോ പ്രക്രിയയും തുടർന്ന് വിഘടിപ്പിക്കുന്നു.

### P1: Class Search - Level 2

```
[User]─── Dept, Class, Year ───► ┌─────────────────────────┐
                                 │ 1.1 Load Departments     │──► D1
                                 └───────────┬─────────────┘
                                              │
                                 ┌────────────▼─────────────┐
                                 │ 1.2 Load Class Locations │──► D2
                                 └───────────┬──────────────┘
                                              │
                                 ┌────────────▼─────────────┐
                                 │ 1.3 Find Location        │
                                 │     (match dept+class+yr)│
                                 └───────────┬──────────────┘
                                              │
                                              └──► Room Result ──► [User]
```

### P2: Exam Seat Search - Level 2

```
[User]─── Reg No/Room ───► ┌─────────────────────────┐
                           │ 2.1 Load Seating Batches│◄── D6
                           └───────────┬─────────────┘
                                        │
                           ┌────────────▼─────────────┐
                           │ 2.2 Load Exam Details   │◄── exam_details
                           └───────────┬─────────────┘
                                        │
                           ┌────────────▼─────────────┐
                           │ 2.3 Lookup by Reg No or  │
                           │     Room Number         │
                           └───────────┬──────────────┘
                                        │
                                        └──► Seat/Room Info ──► [User]
```

### P4: Admin Auth - Level 2

```
[Admin]─── Email, Password ──► ┌─────────────────────────┐
                               │ 4.1 Validate Form Input │
                               └───────────┬─────────────┘
                                            │
                               ┌────────────▼─────────────┐
                               │ 4.2 Set Session Flag     │
                               │     (adminSession=true)  │
                               └───────────┬─────────────┘
                                            │
                                            └──► D7 (write) ──► Redirect Dashboard
```

### P5: Manage Departments - Level 2

```
[Admin]─── CRUD Input ──► ┌─────────────────────────┐
                          │ 5.1 Add Department      │
                          │ 5.2 Edit Department     │
                          │ 5.3 Delete Department   │
                          │ 5.4 View Departments    │
                          └───────────┬─────────────┘
                                       │
                                       └──► D1 (read/write)
```

### P6: Manage Class Locations - Level 2

```
[Admin]─── Location Data ──► ┌─────────────────────────────┐
                             │ 6.1 Add Class Location      │
                             │ 6.2 Edit Class Location     │
                             │ 6.3 Delete Class Location   │
                             │ 6.4 Assign Room to Dept+Cl  │
                             └───────────┬─────────────────┘
                                          │
                                          └──► D2 (read/write)
```

### P9: Import Exam Data - Level 2

```
[Admin]─── PDF File ──► ┌─────────────────────────┐
                       │ 9.1 Parse PDF (pdfjs)   │
                       └───────────┬─────────────┘
                                    │ Raw Text
                       ┌────────────▼─────────────┐
                       │ 9.2 Extract Reg Numbers │
                       └───────────┬──────────────┘
                                    │
                       ┌────────────▼─────────────┐
                       │ 9.3 Get Dept from RegNo │◄── D3 (dept codes)
                       │     (prefix extraction) │
                       └───────────┬─────────────┘
                                    │
                       ┌────────────▼─────────────┐
                       │ 9.4 Store to Exam Data   │
                       └───────────┬─────────────┘
                                    │
                                    └──► D5 (write)
```

### P10: Generate Seating - Level 2

```
[Admin]─── Exam Data ──► ┌─────────────────────────┐
                         │ 10.1 Load Students      │◄── D5
                         └───────────┬────────────┘
                                      │
                         ┌────────────▼────────────┐
                         │ 10.2 Sort by Reg No     │
                         └───────────┬─────────────┘
                                      │
                         ┌────────────▼────────────┐
                         │ 10.3 Group (30/room)    │
                         └───────────┬─────────────┘
                                      │
                         ┌────────────▼────────────┐
                         │ 10.4 Assign Rooms       │
                         └───────────┬─────────────┘
                                      │
                         ┌────────────▼────────────┐
                         │ 10.5 Save Batches       │──► D6
                         └───────────┬─────────────┘
                                      │
                         ┌────────────▼────────────┐
                         │ 10.6 Export PDF (jsPDF) │──► Download
                         └─────────────────────────┘
```

---

## Level 3 DFD

Level 2 പ്രക്രിയകളിൽ ഏറ്റവും സങ്കീർണ്ണമായവയുടെ വിശദ വിഘടനം.

### P9: Import Exam Data - Level 3 (വിശദം)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    P9 - Import Exam Data (Level 3)                           │
└─────────────────────────────────────────────────────────────────────────────┘

[Admin]─── PDF ──► 9.1.1 Load PDF Worker (pdfjs-dist)
                  9.1.2 Get document from file
                  9.1.3 Extract text from each page
                              │
                              ▼
                   9.2.1 Split by lines
                   9.2.2 Regex match register number pattern
                   9.2.3 Extract name, department metadata
                              │
                              ▼
                   9.3.1 Read classFinder_deptExtraction (prefixLength, deptCodeLength)
                   9.3.2 Read classFinder_deptCodes (shortCode -> departmentName)
                   9.3.3 Slice regNo[0:prefixLength] for prefix
                   9.3.4 Map prefix to department via deptCodes
                              │
                              ▼
                   9.4.1 Build student object { registerNumber, name, department }
                   9.4.2 Merge with existing adminComp_examData
                   9.4.3 Save to localStorage
                              │
                              └──► D5
```

### P10: Generate Seating - Level 3 (വിശദം)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    P10 - Generate Seating (Level 3)                           │
└─────────────────────────────────────────────────────────────────────────────┘

[Admin]─── Navigate from PDF Upload ──► 10.1.1 Get location.state.examData
                                        10.1.2 Extract students[], examName, examDate, examTime
                                                    │
                                                    ▼
                                        10.2.1 [...students].sort((a,b) => a.regNo.localeCompare(b.regNo))
                                                    │
                                                    ▼
                                        10.3.1 for i=0; i<len; i+=30
                                        10.3.2 chunk = students.slice(i, i+30)
                                        10.3.3 Create batch object
                                                    │
                                                    ▼
                                        10.4.1 Assign room from AVAILABLE_ROOMS[]
                                        10.4.2 regRange = startReg - endReg
                                        10.4.3 regNos = joined string
                                                    │
                                                    ▼
                                        10.5.1 setSeatingData(arrangedData)
                                        10.5.2 setExamDetails({...})
                                        10.5.3 localStorage.setItem('seating_batches', ...)
                                        10.5.4 localStorage.setItem('exam_details', ...)
                                                    │
                                                    ▼
                                        10.6.1 Create jsPDF doc
                                        10.6.2 autoTable for each batch
                                        10.6.3 doc.save('seating.pdf')
                                                    │
                                                    └──► Download PDF
```

### P6: Manage Class Locations - Level 3 (Edit Flow)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    P6 - Manage Class Locations (Level 3)                     │
└─────────────────────────────────────────────────────────────────────────────┘

6.1 Add:
  Input(deptId, deptName, className, year, room, capacity)
    → 6.1.1 Validate fields
    → 6.1.2 Generate id (Date.now() or uuid)
    → 6.1.3 Append to locations array
    → 6.1.4 Save to D2

6.2 Edit:
  Input(id, updatedFields)
    → 6.2.1 Find location by id
    → 6.2.2 Merge updated fields
    → 6.2.3 Save to D2

6.3 Delete:
  Input(id)
    → 6.3.1 Filter out id from array
    → 6.3.2 Save to D2

6.4 View/Filter:
    → 6.4.1 Load D2
    → 6.4.2 Filter by department (optional)
    → 6.4.3 Render table
```

---

## Level 4 DFD

ഏറ്റവും നിർദ്ദിഷ്ടമായ പ്രവർത്തനങ്ങൾ - Primitive level.

### 9.2.2: Regex Match Register Number - Level 4

```
Input: Raw text lines from PDF
  → 9.2.2.1 Define pattern (e.g. /[0-9]{5,12}/ or college-specific format)
  → 9.2.2.2 For each line: line.match(pattern)
  → 9.2.2.3 Extract match[0] as registerNumber
  → 9.2.2.4 Validate format
  → 9.2.2.5 Return { registerNumber, lineContext }
Output: Array of extracted reg numbers
```

### 9.3.4: Map Prefix to Department - Level 4

```
Input: registerNumber, D3 (deptCodes, extraction config)
  → 9.3.4.1 prefixLength = extraction.prefixLength
  → 9.3.4.2 deptCodeLength = extraction.deptCodeLength
  → 9.3.4.3 prefix = regNo.substring(0, prefixLength)
  → 9.3.4.4 code = regNo.substring(prefixLength, prefixLength + deptCodeLength)
  → 9.3.4.5 lookup = deptCodes.find(d => d.shortCode === code)
  → 9.3.4.6 department = lookup ? lookup.departmentName : "Unknown"
Output: department name
```

### 10.3.2: Chunk Students (30 per room) - Level 4

```
Input: sortedStudents[], STUDENTS_PER_ROOM=30
  → 10.3.2.1 initialized empty arrangedData[]
  → 10.3.2.2 roomIndex = 0
  → 10.3.2.3 for i=0; i < sortedStudents.length; i += 30:
        chunk = sortedStudents.slice(i, i+30)
        room = AVAILABLE_ROOMS[roomIndex] || `Room-${roomIndex+1}`
        startReg = chunk[0].registerNumber
        endReg = chunk[chunk.length-1].registerNumber
        regList = chunk.map(s=>s.registerNumber).join(", ")
        batch = { id, type, regRange, regNos, room, students: chunk }
        arrangedData.push(batch)
        roomIndex++
  → 10.3.2.4 return arrangedData
Output: Array of batch objects
```

### P1.3: Find Location (match) - Level 4

```
Input: departmentName, className, academicYear, D2 (classLocations)
  → 1.3.1 locations = JSON.parse(localStorage.getItem('classFinder_classLocations'))
  → 1.3.2 match = locations.find(l =>
        l.departmentName === departmentName &&
        l.className === className &&
        l.academicYear === academicYear
      )
  → 1.3.3 return match ? match.room : "No room assigned"
Output: room string or "No room assigned"
```

---

## Data Dictionary (സംക്ഷിപ്തം)

| Data Element       | Type   | Store   | Description                          |
|--------------------|--------|---------|--------------------------------------|
| department         | object | D1      | { id, name, programs[], image? }     |
| classLocation      | object | D2      | { id, departmentId, className, academicYear, room, seatCapacity } |
| deptCode           | object | D3      | { shortCode, departmentName }        |
| event              | object | D4      | { id, title, date, time, venue, description, img } |
| examData           | object | D5      | { [examKey]: { students[], collegeName, examName, ... } } |
| seatingBatch       | object | D6      | { id, type, regRange, regNos, room, students[] } |
| adminSession       | string | D7      | "true" or absent                     |

---

## Summary

| Level   | Focus                                    |
|---------|------------------------------------------|
| Level 0 | Context - System vs External entities    |
| Level 1 | Main 10 processes + 7 data stores        |
| Level 2 | Each process sub-steps                   |
| Level 3 | Complex processes (P9, P10, P6) വിശദം  |
| Level 4 | Primitive operations (regex, lookup, chunk) |

---

*Created for ClassFinder project - DFD documentation*
