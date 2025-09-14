import { Component } from '@angular/core';
import { SecondaryButton } from "../../_components/secondary-button/secondary-button";
import { PrimaryButton } from "../../_components/primary-button/primary-button";
import { FormsModule } from '@angular/forms';
import { Certificado } from '../../interfaces/certificado';

@Component({
  selector: 'app-certificado-form',
  imports: [SecondaryButton, PrimaryButton, FormsModule],
  templateUrl: './certificado-form.html',
  styleUrl: './certificado-form.css'
})
export class CertificadoForm {
    certificado: Certificado = {
        atividades: [],
        nome: ''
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
    }

    // clique(){
    //     console.log("clicou")
    // }
}
