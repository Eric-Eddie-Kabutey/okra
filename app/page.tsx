export default function Home() {
  return (
    <section className="pt-32 bg-gray-50 min-h-screen"> 
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose lg:prose-xl max-w-4xl mx-auto">
          <h1>Scroll Down to See the Effect</h1>
          <p>
            As you scroll down this page, you will notice two distinct behaviors for the header area.
          </p>
          
          <h2>1. Initial State (Scroll Position = 0)</h2>
          <p>
            Initially, both the top black banner and the main white navigation bar are visible. The page content starts below them.
          </p>

          <h2>2. On Scroll Down</h2>
          <p>
            When you begin to scroll down, both the banner and the navigation bar will smoothly slide up and out of view. This provides an immersive, full-screen reading experience.
          </p>

          <h2>3. On Scroll Up</h2>
          <p>
            When you scroll back up, only the main white navigation bar will reappear. The black banner remains hidden. This provides quick access to navigation without re-introducing the promotional banner.
          </p>

          <h2>4. Returning to the Top</h2>
          <p>
            The black banner will only reappear if you scroll all the way back to the very top of the page.
          </p>

          {/* Add a lot of content to ensure scrolling */}
          {[...Array(30)].map((_, i) => (
            <p key={i}>
              This is some placeholder content to make the page scrollable.
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
