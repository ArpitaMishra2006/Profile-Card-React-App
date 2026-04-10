import "./App.css";
import ProfileCard from "./Profilecard";

function App() {
  return (
    <div className="container">
      <ProfileCard
        image="/photo1.jpg"
        Name="Arpita Mishra"
        Age="19"
        Course="B-Tech"
        College="UCER"
        />
        <ProfileCard
        image="/photo1.jpg"
        Name="Aditi Singh"
        Age="19"
        Course="B-Tech"
        College="UCER"
        />
    </div>
  );
}
export default App;