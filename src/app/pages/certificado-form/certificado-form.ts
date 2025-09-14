import { Component, ViewChild } from '@angular/core';
import { SecondaryButton } from "../../_components/secondary-button/secondary-button";
import { PrimaryButton } from "../../_components/primary-button/primary-button";
import { FormsModule, NgForm } from '@angular/forms';
import { CertificadoInterface } from '../../interfaces/certificado';
import { CertificadoService } from '../../_services/certificado';
import { v4 as uuidv4} from 'uuid';
import { Router } from '@angular/router';

@Component({
  selector: 'app-certificado-form',
  imports: [SecondaryButton, PrimaryButton, FormsModule],
  templateUrl: './certificado-form.html',
  styleUrl: './certificado-form.css'
})
export class CertificadoForm {

    constructor(private certificadoService: CertificadoService, private route: Router) {}
    @ViewChild('form') form!: NgForm;

    certificado: CertificadoInterface = {
        id: '',
        atividades: [],
        nome: '',
        dataEmissao: ''
    }
    atividade: string = ''

    formValido(){
        return this.certificado.atividades.length > 0 && this.certificado.nome.length > 0
    }

    adicionarAtividade(){
        this.certificado.atividades.push(this.atividade)
        this.atividade = ""
    }

    excluirAtividade(index : number){
        this.certificado.atividades.splice(index, 1)
    }

    submit(){
        if(!this.formValido()) return

        this.certificado.dataEmissao = this.dataAtual();
        this.certificado.id = uuidv4();
        this.certificadoService.adicionarCertificado(this.certificado);

        this.route.navigate(['certificados', this.certificado.id]);

        // this.certificado = this.reset();
        // this.form.resetForm();
    }

    dataAtual(){
        const dataAtual = new Date();
        const dia = String(dataAtual.getDate()).padStart(2, "0");
        const mes = String(dataAtual.getMonth() + 1).padStart(2, "0");
        const ano = dataAtual.getFullYear();

        return `${dia}/${mes}/${ano}`;
    }

    reset(): CertificadoInterface{
        return {
            id: '',
            atividades: [],
            nome: '',
            dataEmissao: ''
        };
    }

    // clique(){
    //     console.log("clicou")
    // }
}
