# Deployment Checklist

## Pre-Deployment

### 1. Local Testing
- [ ] Run `npm install` to ensure all dependencies are installed
- [ ] Run `npm run dev` and test the application locally
- [ ] Test table input (all 20 rows)
- [ ] Test chart visualization
- [ ] Test drag-and-drop functionality
- [ ] Test reset button
- [ ] Test responsive design (resize browser window)
- [ ] Test on mobile device or emulator

### 2. Build Verification
- [ ] Run `npm run build` successfully
- [ ] Check that `dist/` folder is created
- [ ] Run `npm run preview` to test production build
- [ ] Verify no console errors in production build

### 3. Code Quality
- [ ] No TypeScript errors (`npm run build` passes)
- [ ] No linting errors
- [ ] Code is properly formatted
- [ ] All comments are clear and helpful

### 4. Documentation
- [ ] README.md is complete and accurate
- [ ] Usage instructions are clear
- [ ] Repository URL is updated in package.json
- [ ] Author name is added in package.json (optional)
- [ ] LICENSE file is present

## GitHub Setup

### 1. Create Repository
- [ ] Go to https://github.com/new
- [ ] Create repository named `impact-effort-visualizer`
- [ ] Choose public or private
- [ ] Do NOT initialize with README (we already have one)

### 2. Push Code
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Impact Effort Visualizer"

# Add remote (replace with your URL)
git remote add origin https://github.com/yourusername/impact-effort-visualizer.git

# Push
git branch -M main
git push -u origin main
```

- [ ] Code pushed to GitHub successfully
- [ ] Repository is visible on GitHub
- [ ] README displays correctly on GitHub

## Vercel Deployment

### Option A: Vercel Dashboard (Recommended)

1. **Connect Repository**
   - [ ] Go to https://vercel.com
   - [ ] Sign in with GitHub
   - [ ] Click "New Project"
   - [ ] Import your `impact-effort-visualizer` repository

2. **Configure Project**
   - [ ] Framework Preset: Vite (should auto-detect)
   - [ ] Build Command: `npm run build` (should auto-fill)
   - [ ] Output Directory: `dist` (should auto-fill)
   - [ ] Install Command: `npm install` (should auto-fill)
   - [ ] No environment variables needed

3. **Deploy**
   - [ ] Click "Deploy"
   - [ ] Wait for build to complete (1-3 minutes)
   - [ ] Deployment successful ✅

4. **Verify Deployment**
   - [ ] Visit the deployed URL
   - [ ] Test all features on production site
   - [ ] Check mobile responsiveness
   - [ ] Test drag-and-drop on production
   - [ ] Verify no console errors

### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? (your account)
# - Link to existing project? No
# - Project name? impact-effort-visualizer
# - Directory? ./
# - Override settings? No

# Production deployment
vercel --prod
```

- [ ] CLI deployment successful
- [ ] Production URL received
- [ ] Site is live and accessible

## Post-Deployment

### 1. Verify Production Site
- [ ] Open production URL in multiple browsers
- [ ] Test all features work correctly
- [ ] Check mobile view
- [ ] Test drag-and-drop functionality
- [ ] Verify chart renders correctly
- [ ] Check table inputs work
- [ ] Test reset button

### 2. Performance Check
- [ ] Page loads quickly (< 3 seconds)
- [ ] No console errors
- [ ] No 404 errors for assets
- [ ] Chart renders smoothly
- [ ] Drag interactions are responsive

### 3. Update Documentation
- [ ] Add production URL to README.md
- [ ] Add screenshot to README (optional)
- [ ] Update repository description on GitHub
- [ ] Add topics/tags on GitHub (react, typescript, chart-js, visualization)

### 4. Share
- [ ] Copy production URL
- [ ] Test URL in incognito/private window
- [ ] Share with team or stakeholders
- [ ] Gather feedback

## Vercel Configuration

The `vercel.json` file is already configured:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

## Troubleshooting

### Build Fails on Vercel
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility
- Try building locally first: `npm run build`

### Site Loads but Features Don't Work
- Check browser console for errors
- Verify all assets loaded (Network tab)
- Check that Chart.js and plugins loaded
- Clear browser cache and retry

### Drag-and-Drop Not Working
- Verify `chartjs-plugin-dragdata` is installed
- Check browser compatibility
- Test on different devices
- Check console for JavaScript errors

### Chart Not Rendering
- Verify Chart.js is loaded
- Check canvas element is present
- Look for console errors
- Test with simple data first

## Continuous Deployment

Vercel automatically redeploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Description of changes"
git push

# Vercel will automatically:
# 1. Detect the push
# 2. Build the project
# 3. Deploy to production
# 4. Send you a notification
```

## Custom Domain (Optional)

To add a custom domain:
1. Go to Vercel dashboard
2. Select your project
3. Go to Settings > Domains
4. Add your domain
5. Follow DNS configuration instructions
6. Wait for DNS propagation (up to 48 hours)

## Monitoring

Vercel provides:
- [ ] Analytics (page views, visitors)
- [ ] Performance metrics (load times)
- [ ] Error tracking
- [ ] Build logs
- [ ] Deployment history

Access these in the Vercel dashboard.

## Success Criteria

✅ Code on GitHub
✅ Site deployed on Vercel
✅ Production URL accessible
✅ All features working
✅ No console errors
✅ Mobile responsive
✅ Documentation updated

## Next Steps After Deployment

1. **Monitor Usage**
   - Check Vercel analytics
   - Gather user feedback
   - Track any errors

2. **Iterate**
   - Add requested features
   - Fix any bugs
   - Improve UX based on feedback

3. **Promote**
   - Share on social media
   - Add to portfolio
   - Write a blog post
   - Submit to product directories

---

**Congratulations!** 🎉 Your Impact Effort Visualizer is now live and ready to help teams prioritize effectively!

