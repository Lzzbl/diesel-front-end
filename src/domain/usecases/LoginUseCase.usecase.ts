import type { AuthRepository } from "../repositories/AuthRepository.repository";
//import type { User } from "../entities/User.entity";

export class LoginUseCase {
  private authRepository: AuthRepository;

  constructor(authRepository: AuthRepository) {
    this.authRepository = authRepository;
  }

  execute(username: string, password: string) {
    return this.authRepository.login(username, password);
  }
}
