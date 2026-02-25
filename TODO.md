# Network Page Layout Update - TODO List

## Task: Adjust the layout of React LinkedIn clone so the My Network page matches LinkedIn's exact structure and spacing

### Completed:
- [x] Plan created and confirmed

### In Progress:
- [ ] Update Network.css with exact LinkedIn styling

### Pending:
- [ ] Update Network.jsx structure if needed
- [ ] Verify changes

---

## CSS Changes Required:

1. **Container**: 
   - max-width: 1128px
   - margin: 24px auto
   - padding: 0 16px
   - grid-template-columns: 225px 1fr 300px
   - gap: 24px

2. **Left Sidebar (Manage My Network Card)**:
   - width: 225px
   - border: 1px solid rgba(0,0,0,0.15)
   - padding: 16px
   - Menu items: padding 10px 8px, border-radius 6px, hover background #f3f2ef
   - Profile card: margin-top 16px, border-top 1px solid rgba(0,0,0,0.08)

3. **Center Content**:
   - Header Card: border 1px solid rgba(0,0,0,0.15), padding 16px 20px
   - Invitations Card: border 1px solid rgba(0,0,0,0.15), padding 16px
   - Invitation items: justify-content space-between, border-bottom 1px solid rgba(0,0,0,0.08)
   - Accept button: background #0a66c2, color white, border-radius 24px, border none
   - Ignore button: border 1px solid rgba(0,0,0,0.3), border-radius 24px

4. **Right Sidebar (People You May Know)**:
   - width: 300px
   - Card style same as center
   - Person items: flex-direction column, border-bottom 1px solid rgba(0,0,0,0.08)
   - Connect button: border 1px solid #0a66c2, color #0a66c2, background white, border-radius 24px

5. **Responsive**:
   - Below 992px: grid-template-columns: 1fr, left and right sidebars hidden
