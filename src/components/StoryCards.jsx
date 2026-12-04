import { useApp } from '../context'
import story from '../assets/story.jpg'
import inspiration from '../assets/inspiration.jpg'

export default function StoryCards() {
  const { openGallery } = useApp()
  return (
    <div className="sec" id="stories" style={{ paddingBottom: 0 }}>
      <div className="w">
        <div className="dl">
          <div className="pn rv">
            <div>
              <h3>And Then,<br />Forever Happened.</h3>
              <p>“VIVAAHÉ helped us find not just a partner, but a best friend for life.”<span className="au">— Priya &amp; Karthik</span></p>
            </div>
            <img className="st" src={story} alt="Priya and Karthik" />
          </div>
          <div className="pn rv">
            <div>
              <h3>Wedding Inspiration</h3>
              <p>A Celebration of Love &amp; Traditions.</p>
              <a className="btn g" onClick={openGallery}>Explore Gallery →</a>
            </div>
            <img className="ins" src={inspiration} alt="Wedding inspiration" />
          </div>
        </div>
      </div>
    </div>
  )
}
