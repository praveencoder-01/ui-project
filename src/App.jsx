import Page1 from "./components/page1/Page1";
import Page2 from "./components/page2/Page2";

const App = () => {
  const users = [
    {
      img: "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      tag: "Satisfied",
      color: "royalblue",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1668383207188-f5474588d674?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D",
      intro: "",
      tag: "Underserved",
      color: "lightseagreen",
    },
    {
      img: "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D",
      intro: "",
      tag: "Underbanked",
      color: "black",
    },
  ];
  return (
    <div>
      <Page1 users={users} />
      <Page2 />
    </div>
  );
};

export default App;
