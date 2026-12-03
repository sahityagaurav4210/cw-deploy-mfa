import { HttpStatus } from "./constants";

class ApiClient {
  private status: HttpStatus;
  private message: string;
  private requestId: string;
  private data?: any;

  constructor();
  constructor(status: HttpStatus, message: string, requestId: string);
  constructor(
    status: HttpStatus,
    message: string,
    requestId: string,
    data: any,
  );
  constructor(
    status?: HttpStatus,
    message?: string,
    requestId?: string,
    data?: any,
  ) {
    this.status = status ?? HttpStatus.UNDEFINED;
    this.message = message ?? "";
    this.requestId = requestId ?? "";
    this.data = data ?? null;
  }

  public getStatus(): HttpStatus {
    return this.status;
  }

  public getMessage(): string {
    return this.message;
  }

  public getRequestId(): string {
    return this.requestId;
  }

  public getData(): any {
    return this.data;
  }

  public setStatus(status: HttpStatus): void {
    this.status = status;
  }

  public setMessage(message: string): void {
    this.message = message;
  }

  public setRequestId(requestId: string): void {
    this.requestId = requestId;
  }

  public setData(data: any): void {
    this.data = data;
  }

  public toJSON(): Record<string, any> {
    return {
      status: this.status,
      message: this.message,
      requestId: this.requestId,
      data: this.data,
    };
  }
}

export default ApiClient;
