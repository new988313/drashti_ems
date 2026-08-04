import React, { Component } from 'react';
import AuthApi from '../../Services/Authapi';
import { jsPDF } from "jspdf";


class Pdf extends Component {
    constructor(props) {
        super(props);
        this.state = {
            pdfData : [],   
        }

        this.pdfGenrate = this.pdfGenrate.bind(this);
    }

    componentDidMount() {
        this.pdfGenrate();
    }

    pdfGenrate = async () => {
        const input = document.getElementById('datetime-local');
   


        let today = new Date(input.value);
        let month = today.getMonth() + 1;
        let year = today.getFullYear();
        const pdfGen = await AuthApi.getAllSalaryData(month, year);
        if (pdfGen && pdfGen.status === true) {

            this.setState({
                pdfData: pdfGen
            })

            let doc = new jsPDF()
            const el = document.getElementById('content')
            if (typeof (el) === 'object' && el !== null) {
                const width = 170
                const elementHandlers = {
                    '#ignorePDF': (element, renderer) => {
                        return true
                    }
                }


                // doc.setFontSize(1);   
                doc.html(el, {
                    callback: function (doc) {

                        doc.save('sample.pdf');
                    },
                    x: 10,
                    y: 10
                });



            }

        }




    }



    render() {
        return (
            <div style={{visibility:'hidden', position:'absolute'}}>
                <div id="content">
                    <h1 className="ds" >Drashti Communication</h1>


                </div>
            </div>
        )
    }
}

export default Pdf;

