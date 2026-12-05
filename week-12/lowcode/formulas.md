# Low-code build — Google Sheets configuration (free Google account)

Spreadsheet "Week12 Smart Campus", locale United States, two sheets. Sharing: Restricted (owner only).
Typed by me in Google Sheets on 2026-12-05; the formulas were proposed by Claude (Claude Opus 5.5)
and checked with T1–T8.

## Sheet `Bookings` (data, read only by the formulas)

| | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | id | start | end | startMin | endMin | label |
| 2 | B1 | 10:00 | 11:00 | `=ROUND(B2*1440)` | `=ROUND(C2*1440)` | `=TEXT(B2,"hh:mm")&"-"&TEXT(C2,"hh:mm")` |
| 3 | B2 | 14:00 | 15:00 | `=ROUND(B3*1440)` | `=ROUND(C3*1440)` | `=TEXT(B3,"hh:mm")&"-"&TEXT(C3,"hh:mm")` |

## Sheet `Check` (inputs B2–B5, outputs B7–B9, helper minutes in column C)

| Cell | Field | Content |
| --- | --- | --- |
| B2 | `start` | a time typed as HH:MM (e.g. 11:30) |
| C2 | start in minutes | `=IF(ISNUMBER(B2),ROUND(MOD(B2,1)*1440),-1)` |
| B3 | `durationMinutes` | a number (e.g. 60) |
| C3 | end in minutes, or -1 | `=IFERROR(IF(AND(ISNUMBER(B3),B3=INT(B3),B3>0),C2+B3,-1),-1)` |
| B4 | `roomBlocked` | checkbox (Insert → Checkbox) |
| B5 | `now` | 09:00 |
| C5 | now in minutes | `=IF(ISNUMBER(B5),ROUND(MOD(B5,1)*1440),-1)` |
| B7 | `isAvailable` | `=B8="available"` |
| B8 | `reasonCode` | see below |
| B9 | `message` | see below |

B8:
```
=IFS(OR(C2<0,C5<0,C3<0,C3>1440),"invalid_time",C2<=C5,"past_time",B3>120,"too_long",B4=TRUE,"room_blocked",SUMPRODUCT((Bookings!D2:D3<C3)*(Bookings!E2:E3>C2))>0,"overlap",TRUE,"available")
```

B9:
```
=SWITCH(B8,"invalid_time","Enter a duration from 1 to 120 minutes.","past_time","Choose a start time later than now.","too_long","A booking can last at most 120 minutes.","room_blocked","Room A-101 is blocked.","overlap","Overlaps the booking "&IFERROR(INDEX(FILTER(Bookings!F2:F3,(Bookings!D2:D3<C3)*(Bookings!E2:E3>C2)),1),"")&".","available","Room A-101 is available "&TEXT(C2/1440,"hh:mm")&"-"&TEXT(C3/1440,"hh:mm")&".")
```

Screenshots of the configuration: `evidence/lowcode-bookings.png`, `evidence/lowcode-form.png`,
`evidence/lowcode-too-long.png`.
