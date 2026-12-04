import { Component,type ReactNode } from 'react';
interface Props { children:ReactNode; }
interface State { failed:boolean; }
export default class ErrorBoundary extends Component<Props,State>{
 state:State={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){if(this.state.failed)return <main className="container-wide py-20"><div className="card"><h1 className="text-2xl font-semibold">தாய்மடி</h1><p className="my-5">பக்கத்தைத் திறக்க இயலவில்லை. மீண்டும் முயலவும். / Unable to open this page. Please retry.</p><button className="btn-secondary" onClick={()=>this.setState({failed:false})}>மீண்டும் முயல்க / Retry</button></div></main>;return this.props.children;}
}
