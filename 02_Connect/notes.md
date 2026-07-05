## Important Points Learned in This Project

### 1. Concept of 'PROXY'
Proxy ek server hota h jo client aur server ke beech me hota h. Hamare case me, frontend (ya browser) client h jo server (port 3000 pe set h) se request bhej rha h.

Humne `vite.config.js` file me proxy use kiya h. Ye naa sirf URL append krta h balki client ki proxy server me laga deta h jisse server ko lgta h ki request usi ke port (3000) se aa rhi h. Ye CORS issue solve krne me bhi help krta h.

#### CORS Policy
Browsers security reasons ke wajah se **CORS (Cross-Origin Resource Sharing) policy** follow krte h, jisme ek domain se dusre domain pe direct request block ho sakti h. Proxy ka use is problem ko solve krne ke liye hota h taki request same origin se aati dikhe. 

### 2. Axios
Axios `fetch` ki tarah API fetch krne k liye use hoti h, but `fetch` se better h kyu ki ye specifically web fetching k liye banayi gyi h aur isme bhut sari functionalities built-in hoti h jaise ki:
- Automatic JSON conversion
- Request aur Response interceptors
- Error handling
- Timeout aur Cancellation ka support

### 3. **Bad Practice**
Is project me humne frontend me `build` command chalayi. Ye command pura code HTML, CSS aur JS me convert kr deti h aur `dist` folder me store kr deti h jisse browser me render ho sake.

Kai log ye `dist` folder backend me daal dete h, especially jab proxy use ho rha ho aur frontend kahi aur deploy ho. Isse problem ye hoti h ki jab bhi frontend me koi bhi change hoga, hume dobara `build` command run krke `dist` folder backend me replace krna pdega. Ye bhut hi **bad practice** h.

### 4. **Better Practice**
- Backend aur frontend ko **alag-alag deploy** krna chahiye taki koi bhi change ho to sirf wahi part update ho.
- Static files serve krne k liye **CDN ya static hosting services** (Vercel, Netlify, S3) ka use krna chahiye.
- Development ke liye **hot reload** aur API requests k liye **CORS configuration** sahi tarike se set krna chahiye.

Agar ye best practices follow ki jaye to deployment smooth hoga aur baar-baar manual changes krne ki zaroorat nahi padegi.
