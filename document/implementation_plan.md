This implementation plan is optimized for **Cursor** to help you generate code at high velocity. Since we are avoiding a backend, we will use **Next.js** (for its excellent Vercel integration and routing) and **LocalStorage** to persist state across your "Owner" and "Buyer" views.

### **Tech Stack for Cursor Workflow**
*   **Framework:** Next.js (App Router)
*   **Styling:** Tailwind CSS + Shadcn/UI (for professional-grade components)
*   **Maps:** Leaflet.js with React-Leaflet (easiest for polygons without complex API keys)
*   **State Management:** React Context + LocalStorage

---

## **Phase 1: Project Structure & Mock Data**
First, establish the "Database" which will be a JSON file.

### **1.1 Define the Land Schema**
Create a file `src/data/mockLand.ts`. This contains GeoJSON polygons for Thimphu plots (e.g., Babesa or Motithang).

```typescript
export const MOCK_PLOTS = [
  {
    id: "thram-10293",
    thramNo: "10293",
    plotId: "BAB-442",
    ownerName: "Dorji Wangchuk",
    location: "Babesa, Thimphu",
    area: "0.15 Acres",
    status: "Private", // Private, For Sale
    token: null,
    coordinates: [[27.44, 89.65], [27.441, 89.651], [27.442, 89.65], [27.44, 89.65]], // Polygon
  }
];
```

---

## **Phase 2: The Owner Experience (Dashboard)**

### **2.1 Login Interface**
*   **Prompt for Cursor:** *"Create a clean login page using Shadcn UI. It should accept any email and a dummy password '123456'. On success, save a 'user' object to localStorage and redirect to /dashboard."*

### **2.2 The Land Dashboard**
*   **View:** A grid of cards showing "My Lagthrams."
*   **Interactive Map:** Use Leaflet to render the polygons.
*   **Blockchain Indicator:** Add a "Verified on Ledger" badge to every card.
    > *Logic Note:* Display a text block: "Security Protocol: This registry is secured via an Ethereum-compatible Layer 2 (not NDI-dependent)."



### **2.3 "Generate Sale Token" Logic**
When the user clicks the button:
1.  **Generate Token:** `Math.random().toString(36).substr(2, 9).toUpperCase()`.
2.  **Update State:** Change `plot.status` to `"For Sale"` in LocalStorage.
3.  **The "Facebook Kit":** 
    *   **Link:** `[https://your-demo.vercel.app/verify/](https://your-demo.vercel.app/verify/)[token]`
    *   **Visual:** Create a hidden `div` with a nice gradient, the plot boundary polygon as an SVG, and the description. Use a library like `html-to-image` (or just tell the user to screenshot it for the demo) to "export" it.

---

## **Phase 3: The Buyer Experience (Verification Portal)**

### **3.1 Dynamic Verification Route**
Create `src/app/verify/[token]/page.tsx`.
*   **The Look:** A high-trust, minimalist page. 
*   **Features:**
    *   **Verified Tag:** A pulsing green "On-Chain Verified" badge.
    *   **Owner Info:** Display partial info (e.g., "Owner: D. Wang***").
    *   **Blockchain Explorer View:** A "cool" technical tab that shows a fake JSON "Transaction Log" (e.g., `Minted: 2024-05-10`, `State: Marked For Sale`).

### **3.2 "Cool" Features for the Buyer UI**
To make the demo "pop," ask Cursor to implement these:
*   **3D Terrain Toggle:** Use a CSS tilt effect on the map container to give it a 3D "fly-over" feel.
*   **Price History Chart:** A small line chart (using `recharts`) showing the value of land in that Dzongkhag over 5 years.
*   **Proximity Analysis:** Automatically list nearby amenities (e.g., "Nearest Hospital: 1.2km", "Main Road Access: Yes").

---

## **Phase 4: Implementation Checklist for Cursor**

| Step | Action | Prompt Strategy |
| :--- | :--- | :--- |
| **1** | Setup Next.js | `"Initialize a Next.js app with Tailwind and Lucide icons."` |
| **2** | State | `"Create a React Context to manage Land Plots stored in LocalStorage so changes persist."` |
| **3** | Map Component | `"Build a Leaflet map component that accepts a polygon array and auto-zooms to it."` |
| **4** | Sale Logic | `"When Generate Token is clicked, create a unique URL and show a 'Ready for Facebook' share modal."` |
| **5** | Buyer UI | `"Create a public-facing page for /verify/:token that shows a 'Trust Certificate' for the land."` |

---

## **How to handle the "No Backend" on Vercel**
Since you have no backend, the "state" (marking a plot for sale) will only exist on the browser you are using. 
*   **For the Pitch:** Open the "Owner" view in one tab, mark it for sale, copy the link, and open it in a **new tab in the same browser**. Because they share LocalStorage, the Buyer view will "see" the updated status.
*   **Alternative:** For a truly shareable demo, hardcode a few "already for sale" tokens in your mock data file so anyone who visits the link sees a "Verified" result immediately.

### **Pro-Tip for Visual Impact:**
Ask Cursor: *"Add a 'Matrix-style' terminal log overlay at the bottom of the Buyer page that scrolls 'Validating Block...', 'Verifying Merkle Proof...', 'Ownership Confirmed' when the page loads."* It adds that "Blockchain" feel without needing a real node.