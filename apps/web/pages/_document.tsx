import Document, {Head, Html, Main, NextScript} from 'next/document'
export default class AllenDocument extends Document {
  render(){
    const route=this.props.__NEXT_DATA__.page
    const zh=route==='/zh'||route.startsWith('/zh/')
    return <Html lang={zh?'zh-CN':'en'}><Head><link rel="stylesheet" href="/allen.css" /></Head><body><Main/><NextScript/></body></Html>
  }
}
