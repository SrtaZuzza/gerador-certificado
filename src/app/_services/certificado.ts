import { Injectable } from '@angular/core';
import { CertificadoInterface } from '../interfaces/certificado';

@Injectable({
  providedIn: 'root'
})
export class CertificadoService {
    certificados: CertificadoInterface[] = [];

    adicionarCertificado(certificado: CertificadoInterface) {
        this.certificados.unshift({...certificado});
        localStorage.setItem('certificados', JSON.stringify(this.certificados));
    }
}
