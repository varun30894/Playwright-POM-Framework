# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.js >> Login for HRDemo
- Location: tests\Login.spec.js:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic:
    - complementary [ref=e4]:
      - navigation "Sidepanel" [ref=e5]:
        - generic [ref=e6]:
          - link "client brand banner" [ref=e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=e9]
          - text: 
        - generic [ref=e10]:
          - generic [ref=e11]:
            - generic [ref=e12]:
              - textbox "Search" [ref=e15]
              - button "" [ref=e16] [cursor=pointer]:
                - generic [ref=e17]: 
            - separator [ref=e18]
          - list [ref=e19]:
            - listitem [ref=e20]:
              - link "Admin" [ref=e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
                - generic [ref=e24]: Admin
            - listitem [ref=e25]:
              - link "PIM" [ref=e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
                - generic [ref=e40]: PIM
            - listitem [ref=e41]:
              - link "Leave" [ref=e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
                - generic [ref=e45]: Leave
            - listitem [ref=e46]:
              - link "Recruitment" [ref=e47] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
                - generic [ref=e53]: Recruitment
            - listitem [ref=e54]:
              - link "My Info" [ref=e55] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
                - generic [ref=e61]: My Info
            - listitem [ref=e62]:
              - link "Performance" [ref=e63] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
                - generic [ref=e71]: Performance
            - listitem [ref=e72]:
              - link "Dashboard" [ref=e73] [cursor=pointer]:
                - /url: /web/index.php/dashboard/index
                - generic [ref=e76]: Dashboard
            - listitem [ref=e77]:
              - link "Directory" [ref=e78] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
                - generic [ref=e81]: Directory
            - listitem [ref=e82]:
              - link "Maintenance" [ref=e83] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
                - generic [ref=e87]: Maintenance
            - listitem [ref=e88]:
              - link "Claim" [ref=e89] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
                - img [ref=e92]
                - generic [ref=e96]: Claim
            - listitem [ref=e97]:
              - link "Buzz" [ref=e98] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
                - generic [ref=e101]: Buzz
    - banner [ref=e102]:
      - generic [ref=e103]:
        - generic [ref=e104]:
          - text: 
          - heading "Dashboard" [level=6] [ref=e106]
        - link "Upgrade" [ref=e108]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=e109] [cursor=pointer]: Upgrade
        - list [ref=e115]:
          - listitem [ref=e116]:
            - generic [ref=e117] [cursor=pointer]:
              - img "profile picture" [ref=e118]
              - paragraph [ref=e119]: manda user
              - generic [ref=e120]: 
      - navigation "Topbar Menu" [ref=e122]:
        - list [ref=e123]:
          - button "" [ref=e125] [cursor=pointer]:
            - generic [ref=e126]: 
  - generic [ref=e127]:
    - generic [ref=e129]:
      - generic [ref=e131]:
        - generic [ref=e133]:
          - generic [ref=e134]: 
          - paragraph [ref=e135]: My Actions
        - separator [ref=e136]
        - generic [ref=e138]:
          - img "No Content" [ref=e139]
          - paragraph [ref=e140]: No Pending Actions to Perform
      - generic [ref=e142]:
        - generic [ref=e144]:
          - generic [ref=e145]: 
          - paragraph [ref=e146]: Quick Launch
        - separator [ref=e147]
      - generic [ref=e151]:
        - generic [ref=e153]:
          - generic [ref=e154]: 
          - paragraph [ref=e155]: Buzz Latest Posts
        - separator [ref=e156]
      - generic [ref=e160]:
        - generic [ref=e161]:
          - paragraph [ref=e166]: Employees on Leave Today
          - generic [ref=e167] [cursor=pointer]: 
        - separator [ref=e168]
      - generic [ref=e172]:
        - generic [ref=e174]:
          - generic [ref=e175]: 
          - paragraph [ref=e176]: Employee Distribution by Sub Unit
        - separator [ref=e177]
      - generic [ref=e181]:
        - generic [ref=e183]:
          - generic [ref=e184]: 
          - paragraph [ref=e185]: Employee Distribution by Location
        - separator [ref=e186]
    - generic [ref=e189]:
      - paragraph [ref=e190]: OrangeHRM OS 5.8
      - paragraph [ref=e191]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=e192] [cursor=pointer]:
          - /url: http://www.orangehrm.com
        - text: . All rights reserved.
```